import type { ReactNode } from "react";
import { Brand } from "@/components/brand";

/**
 * Estructura visual común de las pantallas públicas de autenticación.
 */
export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <main className="relative grid min-h-screen overflow-hidden px-5 py-8 sm:px-10">
      <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-[#dcebd8] blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#f3d8b6] blur-3xl" />
      <section className="relative m-auto w-full max-w-md border bg-[var(--surface)] p-7 shadow-[0_24px_80px_-40px_rgba(23,34,31,0.45)] sm:p-10">
        <div className="mb-10 flex items-center gap-3">
          <Brand />
          <span className="font-[family-name:var(--font-display)] text-lg font-semibold">OportunidadBot</span>
        </div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">{eyebrow}</p>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight">{title}</h1>
        {subtitle ? <p className="mt-4 text-sm leading-6 text-[#5d6962]">{subtitle}</p> : null}
        {children}
        {footer ? <div className="mt-10 border-t pt-5 text-xs leading-5 text-[#6c766f]">{footer}</div> : null}
      </section>
    </main>
  );
}
