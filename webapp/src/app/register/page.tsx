"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleAlert, Loader2, MailCheck, Eye, EyeOff } from "lucide-react";
import { AuthShell } from "@/features/auth/auth-shell";
import { errorTextClass, inputClass, labelClass, primaryButtonClass } from "@/features/auth/form-styles";
import { MIN_PASSWORD_LENGTH, validatePassword } from "@/features/auth/password";
import { getSupabaseClient } from "@/lib/supabase";

export default function RegisterPage() {
  const supabase = getSupabaseClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  async function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || isSubmitting) return;
    setFormError(null);

    const passwordError = validatePassword(password, confirmation);
    if (passwordError) {
      setFormError(passwordError);
      return;
    }
    if (!acceptedTerms) {
      setFormError("Debes aceptar las condiciones y la política de privacidad.");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      // Anti-enumeración: tanto el alta correcta como un email ya registrado
      // muestran la misma pantalla de "revisa tu correo".
      if (signUpError && !/already|registered|exists/i.test(signUpError.message)) {
        setFormError("No se pudo completar el registro. Inténtalo de nuevo más tarde.");
        return;
      }
      setIsSubmitted(true);
    } catch {
      setFormError("No se pudo conectar con el servicio de autenticación. Inténtalo de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSubmitted) {
    return (
      <AuthShell eyebrow="Registro" title="Revisa tu correo.">
        <p className="mt-6 flex items-start gap-3 text-sm leading-6 text-[#5d6962]">
          <MailCheck className="mt-0.5 shrink-0 text-[var(--accent)]" size={18} />
          Si el correo indicado puede registrarse, recibirás un enlace de confirmación en los próximos minutos.
        </p>
        <p className="mt-2 text-xs text-[#6c766f]">
          Haz click en el enlace de verificación para activar tu cuenta. Una vez verificado, podrás acceder a través del botón "Entrar" en la página de inicio de sesión.
        </p>
        <Link href="/login" className={`mt-8 ${primaryButtonClass}`}>Volver a iniciar sesión</Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      eyebrow="Registro"
      title="Crea tu cuenta."
      subtitle="Regístrate con tu correo electrónico para gestionar tu suscripción y tus oportunidades."
    >
      {supabase ? (
        <form onSubmit={handleRegister} className="mt-6 grid gap-4">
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
                autoComplete="new-password"
                minLength={MIN_PASSWORD_LENGTH}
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
            <span className="mt-1 block text-xs font-normal text-[#6c766f]">Mínimo {MIN_PASSWORD_LENGTH} caracteres.</span>
          </label>
          <label className={labelClass}>
            Repite la contraseña
            <div className="relative">
              <input
                type={showConfirmation ? "text" : "password"}
                required
                autoComplete="new-password"
                minLength={MIN_PASSWORD_LENGTH}
                value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)}
                className={`${inputClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmation(!showConfirmation)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6c766f] hover:text-[var(--accent)] transition-colors"
                aria-label={showConfirmation ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showConfirmation ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </label>
          <label className="flex items-start gap-2 text-xs leading-5 text-[#516057]">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              className="mt-0.5"
            />
            Acepto las condiciones del servicio y la política de privacidad.
          </label>
          {formError && (
            <p className={errorTextClass}>
              <CircleAlert size={18} />
              {formError}
            </p>
          )}
          <button type="submit" disabled={isSubmitting} className={primaryButtonClass}>
            {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : null}
            Crear cuenta
          </button>
          <div className="text-center text-xs text-[#6c766f]">
            ¿Ya tienes cuenta? <Link href="/login" className="hover:text-[var(--accent)]">Inicia sesión</Link>
          </div>
        </form>
      ) : (
        <p className="mt-6 text-sm leading-6 text-[#5d6962]">
          El registro con correo no está disponible en este despliegue. <Link href="/login" className="text-[var(--accent)]">Volver</Link>
        </p>
      )}
    </AuthShell>
  );
}
