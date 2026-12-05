"use client";

import { useEffect, useState } from "react";
import { env } from "@/config/env";
import { apiFetch, parseErrorDetail } from "@/lib/api-client";
import { getSupabaseClient } from "@/lib/supabase";
import type { CurrentUser } from "@/types/user";
import type { Alert } from "@/features/alerts/types";
import type { Feed } from "@/features/sources/types";
import type { Subscription } from "@/features/subscription/types";
import type { EnterpriseTree } from "@/features/enterprise/types";

const apiBaseUrl = env.apiBaseUrl;

export type WorkspaceStatus = "loading" | "unauthenticated" | "no-access" | "ready";

const ACTIVATION_POLL_INTERVAL_MS = 5000;
const ACTIVATION_POLL_TIMEOUT_MS = 120000;
const ACTIVE_SUBSCRIPTION_STATUSES = new Set(["active", "trialing"]);

export function useWorkspace() {
  const [status, setStatus] = useState<WorkspaceStatus>("loading");
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [accountEmail, setAccountEmail] = useState<string | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [feeds, setFeeds] = useState<Feed[]>([]);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [enterpriseTree, setEnterpriseTree] = useState<EnterpriseTree | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isActivatingSubscription, setIsActivatingSubscription] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [workspaceError, setWorkspaceError] = useState<string | null>(null);

  async function loadSubscription(): Promise<boolean> {
    const response = await apiFetch("/api/web/subscription");
    if (response.ok) {
      setSubscription((await response.json()) as Subscription);
      return true;
    }
    if (response.status === 403) {
      // Cuenta autenticada sin plan: el backend aún no expone la suscripción.
      setSubscription(null);
      return false;
    }
    throw new Error("No se pudo cargar la suscripción.");
  }

  async function loadWorkspace() {
    if (!apiBaseUrl) {
      setLoginError("La URL de la API no está configurada en este despliegue.");
      setStatus("unauthenticated");
      return;
    }
    const meResponse = await apiFetch("/api/web/me");
    if (meResponse.status === 401) {
      setUser(null);
      setStatus("unauthenticated");
      return;
    }
    if (meResponse.status === 403) {
      // Cuenta autenticada sin acceso a la webapp (sin plan Professional o superior).
      setUser(null);
      setAccountEmail(await getSessionEmail());
      setStatus("no-access");
      await loadSubscription();
      return;
    }
    if (!meResponse.ok) {
      setUser(null);
      setStatus("unauthenticated");
      return;
    }
    const currentUser = (await meResponse.json()) as CurrentUser;
    setUser(currentUser);

    // `access` ausente equivale a acceso concedido: en ese contrato /me ya exigía plan.
    const canAccess = currentUser.access ? currentUser.access.can_access_web_app : true;
    if (!canAccess) {
      setAccountEmail(await getSessionEmail());
      setStatus("no-access");
      await loadSubscription();
      return;
    }
    setStatus("ready");

    try {
      const [alertsResponse, feedsResponse, subscriptionResponse] = await Promise.all([
        apiFetch("/api/web/alerts"),
        apiFetch("/api/web/feeds"),
        apiFetch("/api/web/subscription"),
      ]);
      // Un 403 puntual de /alerts o /feeds no es fatal si /me respondió OK.
      if (alertsResponse.ok) {
        setAlerts((await alertsResponse.json()) as Alert[]);
      } else if (alertsResponse.status === 403) {
        setAlerts([]);
      } else {
        throw new Error("No se pudieron cargar las oportunidades.");
      }
      if (feedsResponse.ok) {
        setFeeds((await feedsResponse.json()) as Feed[]);
      } else if (feedsResponse.status === 403) {
        setFeeds([]);
      } else {
        throw new Error("No se pudieron cargar las fuentes.");
      }
      if (subscriptionResponse.ok) {
        setSubscription((await subscriptionResponse.json()) as Subscription);
      } else if (subscriptionResponse.status === 403) {
        setSubscription(null);
      } else {
        throw new Error("No se pudo cargar la suscripción.");
      }
      setWorkspaceError(null);
    } catch {
      setWorkspaceError("No se pudieron cargar tus datos. Comprueba tu conexión e inténtalo de nuevo.");
    }

    try {
      const treeResponse = await apiFetch("/api/web/enterprise/tree");
      setEnterpriseTree(treeResponse.ok ? ((await treeResponse.json()) as EnterpriseTree) : null);
    } catch {
      setEnterpriseTree(null);
    }
  }

  useEffect(() => {
    void Promise.resolve()
      .then(loadWorkspace)
      .catch(() => setLoginError("No se pudo conectar con OportunidadBot."))
      .finally(() => {
        setStatus((current) => (current === "loading" ? "unauthenticated" : current));
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update email_verified cache when user logs in (for existing users who verified email after first login)
  useEffect(() => {
    if (user?.email && !user.email_verified) {
      // The backend should have updated email_verified cache, but if not, trigger a refresh
      void loadWorkspace();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email, user?.email_verified]);

  // Tras volver de checkout, re-consulta la suscripción hasta que el webhook la active.
  useEffect(() => {
    if (!isActivatingSubscription) return;
    let stopped = false;
    const startedAt = Date.now();

    async function pollSubscription() {
      if (stopped) return;
      if (Date.now() - startedAt > ACTIVATION_POLL_TIMEOUT_MS) {
        setIsActivatingSubscription(false);
        return;
      }
      try {
        const response = await apiFetch("/api/web/subscription");
        if (response.ok) {
          const body = (await response.json()) as Subscription;
          setSubscription(body);
          if (ACTIVE_SUBSCRIPTION_STATUSES.has(body.status)) {
            setIsActivatingSubscription(false);
            await loadWorkspace();
            return;
          }
        }
      } catch {
        /* el webhook aún no ha actualizado la suscripción; seguir esperando */
      }
    }

    const intervalId = window.setInterval(() => void pollSubscription(), ACTIVATION_POLL_INTERVAL_MS);
    const onFocus = () => void pollSubscription();
    window.addEventListener("focus", onFocus);
    return () => {
      stopped = true;
      window.clearInterval(intervalId);
      window.removeEventListener("focus", onFocus);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActivatingSubscription]);

  async function retryLoadWorkspace() {
    setIsRefreshing(true);
    try {
      await loadWorkspace();
    } catch {
      setWorkspaceError("No se pudieron cargar tus datos. Comprueba tu conexión e inténtalo de nuevo.");
    } finally {
      setIsRefreshing(false);
    }
  }

  async function logout() {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session) await supabase.auth.signOut();
      } catch {
        /* continuar con el cierre de sesión del backend */
      }
    }
    try {
      await apiFetch("/api/web/auth/logout", { method: "POST" });
    } catch {
      /* la cookie se limpia en el backend; ignorar fallos de red */
    }
    setUser(null);
    setAccountEmail(null);
    setAlerts([]);
    setFeeds([]);
    setSubscription(null);
    setEnterpriseTree(null);
    setWorkspaceError(null);
    setIsActivatingSubscription(false);
    setStatus("unauthenticated");
  }

  async function addFeed(url: string): Promise<string | null> {
    const response = await apiFetch("/api/web/feeds", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    if (!response.ok) {
      return parseErrorDetail(response, "No se pudo añadir la fuente.");
    }
    const created = (await response.json()) as Feed;
    setFeeds((current) => [...current, created]);
    return null;
  }

  async function toggleFeed(feed: Feed): Promise<string | null> {
    const response = await apiFetch(`/api/web/feeds/${feed.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !feed.is_active }),
    });
    if (!response.ok) {
      return parseErrorDetail(response, "No se pudo actualizar la fuente.");
    }
    const updated = (await response.json()) as Feed;
    setFeeds((current) => current.map((item) => (item.id === updated.id ? updated : item)));
    return null;
  }

  async function deleteFeed(feedId: number): Promise<string | null> {
    const response = await apiFetch(`/api/web/feeds/${feedId}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      return parseErrorDetail(response, "No se pudo eliminar la fuente.");
    }
    setFeeds((current) => current.filter((item) => item.id !== feedId));
    return null;
  }

  async function startCheckout(plan: string): Promise<string | null> {
    const response = await apiFetch("/api/web/subscription/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan }),
    });
    if (!response.ok) {
      return parseErrorDetail(response, "No se pudo iniciar el pago.");
    }
    const body = (await response.json()) as { url: string };
    window.open(body.url, "_blank", "noopener,noreferrer");
    setIsActivatingSubscription(true);
    return null;
  }

  async function openBillingPortal(): Promise<string | null> {
    const response = await apiFetch("/api/web/subscription/portal", {
      method: "POST",
    });
    if (!response.ok) {
      return parseErrorDetail(response, "No se pudo abrir el portal de facturación.");
    }
    const body = (await response.json()) as { url: string };
    window.open(body.url, "_blank", "noopener,noreferrer");
    return null;
  }

  return {
    status,
    user,
    accountEmail,
    alerts,
    feeds,
    subscription,
    enterpriseTree,
    isLoading: status === "loading",
    isRefreshing,
    isActivatingSubscription,
    loginError,
    workspaceError,
    loadWorkspace,
    retryLoadWorkspace,
    logout,
    addFeed,
    toggleFeed,
    deleteFeed,
    startCheckout,
    openBillingPortal,
  };
}

async function getSessionEmail(): Promise<string | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;
  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    return session?.user?.email ?? null;
  } catch {
    return null;
  }
}