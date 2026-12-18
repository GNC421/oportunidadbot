"use client";

import Link from "next/link";
import { useEffect } from "react";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Globe, ShieldCheck, TimerReset, ScanSearch, Check, Sparkles } from "lucide-react";

import { pushViewItem } from "@/lib/analytics";
import { isRealUrl, siteConfig } from "@/lib/site";

// Push view_item on page view
useEffect(() => {
  pushViewItem({ item_name: "Plan Professional", price: 24.9 });
}, []);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const staggerGroup = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export default function PreciosPage() {
  return (
    <main className="relative overflow-hidden">
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-16 pt-6 sm:px-8 lg:px-10">
        <header className="sticky top-4 z-30 mb-12">
          <div className="glass-panel mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold">OportunidadBot</p>
                <p className="text-xs text-muted-foreground">IA para oportunidades inmobiliarias</p>
              </div>
            </div>
            <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
              <a href="/#beneficios" className="transition hover:text-foreground">Beneficios</a>
              <a href="/#como-funciona" className="transition hover:text-foreground">Cómo funciona</a>
              <Link href="/" className="transition hover:text-foreground">Home</Link>
              <Link href="/about" className="transition hover:text-foreground">Sobre nosotros</Link>
            </nav>
          </div>
        </header>

        <div className="grid flex-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <motion.div
            className="max-w-3xl"
            initial="hidden"
            animate="visible"
            variants={staggerGroup}
          >
            <motion.div variants={fadeUp}>
              <Badge variant="accent" className="mb-6 w-fit gap-2 px-4 py-1.5 text-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Acceso anticipado para profesionales inmobiliarios
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-balance text-5xl font-semibold leading-[0.95] sm:text-6xl lg:text-7xl"
            >
              Planes y precios
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground sm:text-xl"
            >
              Elige el plan que mejor se adapte a tu flujo de trabajo. Tres opciones diseñadas para equipos de todos los tamaños que quieren detectar oportunidades inmobiliarias antes que la competencia.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <a href="#contacto">Quiero acceso anticipado</a>
              </Button>
              <Link className="transition hover:text-foreground" href="#precios">
                <Button variant="outline" size="lg">Ver planes</Button>
              </Link>
            </motion.div>

            <motion.div
              variants={staggerGroup}
              className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {Object.values(siteConfig.pricingPlans).map((plan) => (
                <motion.div key={plan.name} variants={fadeUp} className="flex h-full">
                  <Card className="rounded-3xl bg-card-strong/80 flex flex-col w-full overflow-hidden border-border/50">
                    <CardHeader className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Plan</p>
                          <h3 className="mt-1 text-2xl font-bold truncate text-foreground">{plan.name}</h3>
                        </div>
                        {plan.featured && (
                          <Badge variant="accent" className="shrink-0 whitespace-nowrap text-[10px] sm:text-xs">Más equilibrado</Badge>
                        )}
                      </div>
                      <div className="mt-6 flex items-baseline gap-1 flex-wrap">
                        <span className="font-display text-4xl sm:text-5xl font-bold text-foreground">{plan.price}</span>
                        <span className="text-sm text-muted-foreground font-medium">/mes</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5 sm:p-6 flex-1">
                      <ul className="space-y-3.5 text-sm">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3 text-muted-foreground leading-snug">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <span className="break-words" dangerouslySetInnerHTML={{ __html: feature }} />
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter className="p-5 sm:p-6 pt-0">
                      <Button asChild variant={plan.featured ? "default" : "outline"} className="w-full rounded-2xl py-6 font-semibold transition-all hover:scale-[1.02]">
                        <a href="#contacto">Quiero acceso anticipado</a>
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.12 }}
            className="relative"
          >
            <div className="grid-surface glass-panel relative overflow-hidden rounded-[2rem] p-4 sm:p-6">
              <div className="absolute inset-x-10 top-0 h-32 rounded-full bg-primary/10 blur-3xl" />
              <div className="relative rounded-[1.6rem] border border-white/40 bg-slate-950 p-5 text-slate-50 shadow-2xl shadow-slate-950/20">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-teal-300">Funcionalidades</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold">Incluye</h3>
                  </div>
                  <Badge className="bg-teal-400/14 text-teal-100">Telegram activo</Badge>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-slate-400">Fuentes monitorizadas</p>
                    <p className="mt-2 text-3xl font-semibold">{siteConfig.pricingPlans.Starter?.features?.[0]?.includes?.("Hasta 3") ? "Hasta 3" : "N/A"}</p>
                    <p className="mt-1 text-sm text-slate-400">por plan (según nivel)</p>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-slate-400">Alertas por Telegram</p>
                    <p className="mt-2 text-3xl font-semibold">Ilimitadas</p>
                    <p className="mt-1 text-sm text-slate-400">en todos los planes</p>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-slate-400">IA vertical inmobiliaria</p>
                    <p className="mt-2 text-3xl font-semibold">Clasificación inteligente</p>
                    <p className="mt-1 text-sm text-slate-400">de todas las publicaciones</p>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-slate-400">Prioridad de procesamiento</p>
                    <p className="mt-2 text-3xl font-semibold">{siteConfig.pricingPlans.Professional?.featured ? "Alta" : "Estándar"}</p>
                    <p className="mt-1 text-sm text-slate-400">según plan seleccionado</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.section id="precios" className="mb-24">
            <SectionHeading
              eyebrow="Precios"
              title="Tres planes para anticipar el encaje de valor antes del lanzamiento."
              description="No son precios definitivos. Sirven para comunicar posicionamiento y ayudarte a evaluar el potencial retorno."
              align="center"
            />
            <div className="mt-4 text-center text-sm text-muted-foreground">
              Los precios pueden variar antes del lanzamiento.
            </div>
            <div className="mt-12 grid gap-5 xl:grid-cols-3">
              {Object.values(siteConfig.pricingPlans).map((plan) => (
                <Card
                  key={plan.name}
                  className={cn(
                    "rounded-[2rem]",
                    plan.featured && "border-primary/40 bg-card-strong shadow-[0_28px_90px_-48px_rgba(15,118,110,0.8)]"
                  )}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{plan.name}</CardTitle>
                      {plan.featured ? <Badge>Más equilibrado</Badge> : null}
                    </div>
                    <div className="flex items-end gap-2">
                      <span className="font-display text-5xl font-semibold">{plan.price}</span>
                      <span className="pb-1 text-sm text-muted-foreground">/mes</span>
                    </div>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm text-muted">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span dangerouslySetInnerHTML={{ __html: feature }} />
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant={plan.featured ? "default" : "outline"} className="w-full">
                      <a href="#contacto">Quiero acceso anticipado</a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </motion.section>
        </div>
      </section>
    </main>
  );
}