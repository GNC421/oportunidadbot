import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Globe, Mail, MessageSquare, Sparkles, ShieldCheck } from "lucide-react";

import ContactForm from "./ContactForm";

export const metadata = {
  title: "Contacto - OportunidadBot",
  description: "Contacta con OportunidadBot para solicitar acceso anticipado, dudas sobre planes o consultas. Te respondemos en menos de 24 h laborables.",
};

export default function ContactPage() {
  return (
    <main className="relative overflow-hidden">
      <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 pb-16 pt-6 sm:px-8 lg:px-10">
        {/* Header */}
        <header className="sticky top-4 z-30 mb-12">
          <div className="glass-panel mx-auto flex max-w-4xl items-center justify-between rounded-full px-5 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold">OportunidadBot</p>
                <p className="text-xs text-muted-foreground">IA para oportunidades inmobiliarias</p>
              </div>
            </div>
          </div>
        </header>

        {/* H1 + Intro */}
        <div className="mb-12">
          <Badge className="mb-4 w-fit gap-2 px-4 py-1.5 text-sm" variant="accent">
            <Sparkles className="h-3.5 w-3.5" />
            Contacto
          </Badge>

          <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl text-foreground">
            Contacto
          </h1>

          <p className="mt-4 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground">
            ¿Tienes dudas sobre OportunidadBot? Solicita acceso anticipado, solicita información sobre planes o cuéntanos tu caso. Te respondemos en menos de 24 h laborables.
          </p>
        </div>

        {/* Preguntas frecuentes */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-foreground mb-4">
            Preguntas frecuentes
          </h3>
          <p className="text-muted-foreground mb-6">
            Estas respuestas suelen resolver tus dudas sin necesidad de contactar:
          </p>
          <ul className="space-y-3 text-sm">
            <li>
              <Link
                href="/software-captacion-inmobiliaria"
                className="text-primary hover:underline font-medium"
              >
                ¿Qué es OportunidadBot y cómo funciona?
              </Link>
            </li>
            <li>
              <Link
                href="/precios"
                className="text-primary hover:underline font-medium"
              >
                Consulta los planes y precios
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="text-primary hover:underline font-medium"
              >
                Preguntas frecuentes sobre captación inmobiliaria
              </Link>
            </li>
          </ul>
        </div>

        {/* Canales de contacto */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-foreground mb-6">
            Múltiples canales para atenderte
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:max-w-3xl">
            {/* Formulario */}
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Formulario de contacto</CardTitle>
                <CardDescription>
                  Tu consulta se queda en manos de nuestro equipo. Te responderemos en menos de 24 h laborables.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>

            {/* Canales adicionales */}
            <div className="space-y-6">
              <Card className="rounded-2xl">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base sm:text-lg">Canales de contacto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-start gap-3 mb-2">
                      <Mail className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground text-sm">Email</p>
                        <p className="text-sm text-muted-foreground">
                          hola@oportunidadbot.com <span className="text-xs text-muted-foreground/70">(para dudas comerciales y acceso anticipado)</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-start gap-3 mb-2">
                      <MessageSquare className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground text-sm">Prensa / Partnership</p>
                        <p className="text-sm text-muted-foreground">
                          Para consultas de medios, colaboraciones o eventos
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* CTA final */}
        <section id="contacto" className="mb-24">
          <Card className="overflow-hidden rounded-3xl border-0">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:p-8">
              <div className="rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 p-5 sm:p-6 text-white">
                <Badge className="bg-white/10 text-white mb-4">
                  Acceso anticipado
                </Badge>
                <h2 className="mt-4 text-balance text-2xl sm:text-3xl font-semibold">
                  ¿Listo para ser el primero en recibir oportunidades?
                </h2>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  Únete a la lista prioritaria de lanzamiento y obtén acceso exclusivo antes del público general.
                </p>
                <div className="mt-6 space-y-3 text-sm text-slate-300">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-4 w-4 text-teal-300" />
                    <span>Primero serán notificados de precios y disponibilidad</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-4 w-4 text-teal-300" />
                    <span>Acceso a soporte prioritario durante el beta</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card-strong/90 p-5 sm:p-6">
                <p className="text-xs text-muted-foreground text-center mb-3">
                  Al enviar el formulario, nos indicas interés en recibir información de acceso anticipado.
                </p>
                <ContactForm />
              </div>
            </div>
          </Card>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-8 text-sm text-muted-foreground">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-base font-semibold text-foreground">OportunidadBot</p>
              <p className="mt-1">IA para oportunidades inmobiliarias</p>
            </div>
            <div className="flex flex-wrap gap-5">
              <Link href="/#como-funciona" className="transition hover:text-foreground">Cómo funciona</Link>
              <Link href="/software-captacion-inmobiliaria" className="transition hover:text-foreground">Software captación</Link>
              <Link href="/precios" className="transition hover:text-foreground">Precios</Link>
              <Link href="/blog" className="transition hover:text-foreground">Blog</Link>
              <Link href="/avisolegal" className="transition hover:text-foreground">Aviso legal</Link>
              <Link href="/privacidad" className="transition hover:text-foreground">Privacidad</Link>
              <Link href="/terminos" className="transition hover:text-foreground">Términos</Link>
              <Link href="/contacto" className="transition hover:text-foreground font-medium">Contacto</Link>
            </div>
          </div>
        </footer>
      </section>
    </main>
  );
}