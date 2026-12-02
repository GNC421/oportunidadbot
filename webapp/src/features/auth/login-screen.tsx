"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleAlert, Loader2, ShieldCheck, Eye, EyeOff } from "lucide-react";
import { AuthShell } from "@/features/auth/auth-shell";
import { TelegramLogin } from "@/features/auth/telegram-login";
import { errorTextClass, inputClass, labelClass, primaryButtonClass } from "@/features/auth/form-styles";
import { getSupabaseClient } from "@/lib/supabase";

export function LoginScreen({ error }: { error?: string | null }) {
  const supabase = getSupabaseClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  async function handleEmailLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || isSubmitting) return;
    setFormError(null);
    setIsSubmitting(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError) {
        // Mensaje genérico: no revelar si el email existe.
        setFormError("Credenciales no válidas. Comprueba tu correo y contraseña.");
        return;
      }
      window.location.assign("/");
    } catch {
      setFormError("No se pudo conectar con el servicio de autenticación. Inténtalo de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Acceso privado"
      title="Tus oportunidades, en un solo lugar."
      subtitle="Accede con tu correo y contraseña o con la cuenta de Telegram vinculada a tu suscripción Professional o Enterprise."
      footer={
        <span className="flex gap-3">
          <ShieldCheck className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
          Tu identidad se verifica directamente con el proveedor de acceso.
        </span>
      }
    >
      {supabase ? (
        <form onSubmit={handleEmailLogin} className="mt-6 grid gap-4">
          <label className={labelClass}>
            Correo electrónico
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={inputClass}
            />
          </label>
          <label className={labelClass}>
            Contraseña
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={`${inputClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6c766f] hover:text-[var(--accent)] transition-colors"
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </label>
          {formError && (
            <p className={errorTextClass}>
              <CircleAlert size={18} />
              {formError}
            </p>
          )}
          <button type="submit" disabled={isSubmitting} className={primaryButtonClass}>
            {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : null}
            Entrar
          </button>
          <div className="flex justify-between text-xs text-[#6c766f]">
            <Link href="/forgot-password" className="hover:text-[var(--accent)]">¿Olvidaste tu contraseña?</Link>
            <Link href="/register" className="hover:text-[var(--accent)]">Crear cuenta</Link>
          </div>
        </form>
      ) : null}
      <div className="mt-6 border-t pt-6">
        <TelegramLogin />
      </div>
      {error && (
        <p className={`mt-4 ${errorTextClass}`}>
          <CircleAlert size={18} />
          {error}
        </p>
      )}
    </AuthShell>
  );
}
