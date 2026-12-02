"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, MailCheck } from "lucide-react";
import { AuthShell } from "@/features/auth/auth-shell";
import { inputClass, labelClass, primaryButtonClass } from "@/features/auth/form-styles";
import { getSupabaseClient } from "@/lib/supabase";

export default function ForgotPasswordPage() {
  const supabase = getSupabaseClient();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  async function handleResetRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      });
    } catch {
      /* mensaje genérico en todos los casos */
    } finally {
      setIsSubmitting(false);
      // Anti-enumeración: mismo mensaje exista o no el correo.
      setIsSubmitted(true);
    }
  }

  if (isSubmitted) {
    return (
      <AuthShell eyebrow="Recuperar acceso" title="Revisa tu correo.">
        <p className="mt-6 flex items-start gap-3 text-sm leading-6 text-[#5d6962]">
          <MailCheck className="mt-0.5 shrink-0 text-[var(--accent)]" size={18} />
          Si el correo indicado está registrado, recibirás un enlace para restablecer tu contraseña.
        </p>
        <Link href="/login" className={`mt-8 ${primaryButtonClass}`}>Volver a iniciar sesión</Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      eyebrow="Recuperar acceso"
      title="Restablece tu contraseña."
      subtitle="Indica tu correo electrónico y te enviaremos un enlace para crear una nueva contraseña."
    >
      {supabase ? (
        <form onSubmit={handleResetRequest} className="mt-6 grid gap-4">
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
          <button type="submit" disabled={isSubmitting} className={primaryButtonClass}>
            {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : null}
            Enviar enlace
          </button>
          <div className="text-center text-xs text-[#6c766f]">
            <Link href="/login" className="hover:text-[var(--accent)]">Volver a iniciar sesión</Link>
          </div>
        </form>
      ) : (
        <p className="mt-6 text-sm leading-6 text-[#5d6962]">
          La recuperación por correo no está disponible en este despliegue. <Link href="/login" className="text-[var(--accent)]">Volver</Link>
        </p>
      )}
    </AuthShell>
  );
}
