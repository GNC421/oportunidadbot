import { env } from "@/config/env";
import { getSupabaseClient } from "@/lib/supabase";

export async function parseErrorDetail(response: Response, fallback: string): Promise<string> {
  try {
    const body = (await response.json()) as { detail?: string };
    return body?.detail ?? fallback;
  } catch {
    return fallback;
  }
}

/**
 * Fetch contra el API privada con doble credencial:
 * - Si hay sesión de Supabase, envía `Authorization: Bearer <access_token>`.
 * - Si no, usa la cookie de sesión de Telegram (credentials: "include").
 */
export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  const supabase = getSupabaseClient();
  if (supabase) {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session?.access_token) {
      headers.set("Authorization", `Bearer ${session.access_token}`);
      return fetch(`${env.apiBaseUrl}${path}`, { ...init, headers });
    }
  }
  return fetch(`${env.apiBaseUrl}${path}`, { ...init, headers, credentials: "include" });
}
