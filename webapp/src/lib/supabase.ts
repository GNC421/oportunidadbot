"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { env } from "@/config/env";

let browserClient: SupabaseClient | null = null;

/**
 * Cliente Supabase de navegador (clave publishable, nunca service role).
 * Devuelve null cuando el despliegue no tiene Supabase configurado: en ese
 * caso la webapp sigue funcionando solo con la cookie de sesión de Telegram.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (!env.supabaseUrl || !env.supabasePublishableKey) return null;
  if (!browserClient) {
    browserClient = createBrowserClient(env.supabaseUrl, env.supabasePublishableKey);
  }
  return browserClient;
}
