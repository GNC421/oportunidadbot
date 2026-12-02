"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CircleAlert, Loader2, Eye, EyeOff } from "lucide-react";
import { AuthShell } from "@/features/auth/auth-shell";
import { errorTextClass, inputClass, labelClass, primaryButtonClass } from "@/features/auth/form-styles";
import { MIN_PASSWORD_LENGTH, validatePassword } from "@/features/auth/password";
import { getSupabaseClient } from "@/lib/supabase";

type RecoveryState = "checking" | "ready" | "invalid" | "done";

export default function ResetPasswordPage() {
  const supabase = getSupabaseClient();
  const [recoveryState, setRecoveryState] = useState<RecoveryState>(() => (supabase ? "checking" : "invalid"));
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    let settled = false;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" || (session && !settled)) {
        settled = true;
        setRecoveryState("ready");
      }
    });
    // La sesión de recuperación la establece /auth/callback al canjear el código.
    void supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        settled = true;
        setRecoveryState("ready");
      } else {
        // Da un margen por si el cliente aún está procesando el enlace.
        setTimeout(() => {
          if (!settled) setRecoveryState("invalid");
        }, 3000);
      }
    });
    return () => subscription.unsubscribe();
  }, [supabase]);

  async function handlePasswordUpdate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || isSubmitting) return;
    setFormError(null);
    const passwordError = validatePassword(password, confirmation);
    if (passwordError) {
      setFormError(passwordError);
      return;
    }
    setIsSubmitting(true);
    try {
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) {
        setFormError("No se pudo actualizar la contraseña. El enlace puede haber caducado; solicita uno nuevo.");
        return;
      }
      setRecoveryState("done");
    } catch {
      setFormError("No se pudo conectar con el servicio de autenticación. Inténtalo de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (recoveryState === "checking") {
    return (
      <AuthShell eyebrow="Recuperar acceso" title="Comprobando enlace...">
        <p className="mt-6 flex items-center gap-3 text-sm text-[#5d6962]">
          <Loader2 size={18} className="animate-spin text-[var(--accent)]" />
          Validando tu enlace de recuperación.
        </p>
      </AuthShell>
    );
  }

  if (recoveryState === "invalid") {
    return (
      <AuthShell eyebrow="Recuperar acceso" title="Enlace no válido o caducado.">
        <p className="mt-6 text-sm leading-6 text-[#5d6962]">
          El enlace de recuperación no es válido o ha caducado. Solicita uno nuevo para restablecer tu contraseña.
        </p>
        <Link href="/forgot-password" className={`mt-8 ${primaryButtonClass}`}>Solicitar nuevo enlace</Link>
      </AuthShell>
    );
  }

  if (recoveryState === "done") {
    return (
      <AuthShell eyebrow="Recuperar acceso" title="Contraseña actualizada.">
        <p className="mt-6 text-sm leading-6 text-[#5d6962]">
          Tu contraseña se ha actualizado correctamente. Ya puedes acceder a tu panel.
        </p>
        <Link href="/" className={`mt-8 ${primaryButtonClass}`}>Ir a mi panel</Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      eyebrow="Recuperar acceso"
      title="Crea una nueva contraseña."
    >
      <form onSubmit={handlePasswordUpdate} className="mt-6 grid gap-4">
        <label className={labelClass}>
          Nueva contraseña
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
        {formError && (
          <p className={errorTextClass}>
            <CircleAlert size={18} />
            {formError}
          </p>
        )}
        <button type="submit" disabled={isSubmitting} className={primaryButtonClass}>
          {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : null}
          Guardar contraseña
        </button>
      </form>
    </AuthShell>
  );
}
