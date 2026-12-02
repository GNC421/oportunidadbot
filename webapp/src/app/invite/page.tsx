"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CircleAlert, Loader2 } from "lucide-react";
import { AuthShell } from "@/features/auth/auth-shell";
import { errorTextClass, primaryButtonClass } from "@/features/auth/form-styles";
import { apiFetch, parseErrorDetail } from "@/lib/api-client";

type InviteState = "working" | "success" | "error" | "unauthenticated";

function InviteAcceptance() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [state, setState] = useState<InviteState>("working");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    if (!token) {
      setState("error");
      setErrorMessage("El enlace de invitación no es válido.");
      return;
    }

    async function acceptInvitation() {
      try {
        const response = await apiFetch("/api/web/enterprise/invitations/accept", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });
        if (response.status === 401) {
          setState("unauthenticated");
          return;
        }
        if (!response.ok) {
          setErrorMessage(await parseErrorDetail(response, "No se pudo aceptar la invitación."));
          setState("error");
          return;
        }
        setState("success");
        setTimeout(() => window.location.assign("/"), 2000);
      } catch {
        setErrorMessage("No se pudo conectar con OportunidadBot. Inténtalo de nuevo.");
        setState("error");
      }
    }

    void acceptInvitation();
  }, [token]);

  return (
    <AuthShell eyebrow="Invitación Enterprise" title="Unirse a la organización.">
      {state === "working" && (
        <p className="mt-6 flex items-center gap-3 text-sm text-[#5d6962]">
          <Loader2 size={18} className="animate-spin text-[var(--accent)]" />
          Procesando tu invitación...
        </p>
      )}
      {state === "success" && (
        <>
          <p className="mt-6 text-sm leading-6 text-[#5d6962]">
            Invitación aceptada. Redirigiendo a tu panel...
          </p>
          <Link href="/" className={`mt-8 ${primaryButtonClass}`}>Ir a mi panel</Link>
        </>
      )}
      {state === "unauthenticated" && (
        <>
          <p className="mt-6 text-sm leading-6 text-[#5d6962]">
            Debes iniciar sesión para aceptar la invitación. Vuelve a abrir este enlace después de acceder.
          </p>
          <Link href="/login" className={`mt-8 ${primaryButtonClass}`}>Iniciar sesión</Link>
        </>
      )}
      {state === "error" && (
        <>
          <p className={`mt-6 ${errorTextClass}`}>
            <CircleAlert size={18} />
            {errorMessage ?? "No se pudo aceptar la invitación."}
          </p>
          <Link href="/" className={`mt-8 ${primaryButtonClass}`}>Volver al panel</Link>
        </>
      )}
    </AuthShell>
  );
}

export default function InvitePage() {
  return (
    <Suspense
      fallback={
        <AuthShell eyebrow="Invitación Enterprise" title="Unirse a la organización.">
          <p className="mt-6 flex items-center gap-3 text-sm text-[#5d6962]">
            <Loader2 size={18} className="animate-spin text-[var(--accent)]" />
            Cargando...
          </p>
        </AuthShell>
      }
    >
      <InviteAcceptance />
    </Suspense>
  );
}
