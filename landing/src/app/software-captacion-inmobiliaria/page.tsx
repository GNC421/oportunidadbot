"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Globe, ShieldCheck, Clock3, Search, Folder, Sparkles, ArrowRight, Radar, Bot, Check } from "lucide-react";

import { siteConfig } from "@/lib/site";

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

export default function SoftwareCaptacionPage() {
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
              <a href="/#precios" className="transition hover:text-foreground">Precios</a>
              <Link passHref href="/about" className="transition hover:text-foreground">Sobre nosotros</Link>
            </nav>
          </div>
        </header>

        <div className="grid flex-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerGroup}
            className="max-w-100% w-full"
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
              Software para captación inmobiliaria: automatiza la detección de oportunidades antes que tu competencia.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground sm:text-xl"
            >
              OportunidadBot transforma fuentes online no estructuradas en alertas inteligentes por Telegram. Configura una fuente, deja que nuestra IA filtre el ruido y recibe oportunidades reales en tiempo real.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <a href="#contacto">
                  Quiero acceso anticipado
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link passHref href="#como-funciona" className="transition hover:text-foreground">Ver cómo funciona</Link>
              </Button>
            </motion.div>

            <motion.div
              variants={staggerGroup}
              className="mt-10 grid gap-4 sm:grid-cols-3"
            >
              {[
                {
                  icon: Globe,
                  title: "Monitorización de fuentes",
                  description:
                    "Transformamos cualquier fuente online (Reddit, foros, Tablón de Anuncios) en un feed RSS compatible para vigilancia continua.",
                },
                {
                  icon: Radar,
                  title: "Filtrado por IA",
                  description:
                    "Nuestra IA vertical inmobiliaria analiza intención, ubicación y operación para descartar ruido y dejar solo oportunidades reales.",
                },
                {
                  icon: Bot,
                  title: "Alertas en Telegram",
                  description:
                    "Recibe notificaciones instantáneas por Telegram solo cuando se detecta una oportunidad que encaja con tu perfil de búsqueda.",
                },
                {
                  icon: ShieldCheck,
                  title: "Enfoque vertical",
                  description:
                    "El producto está afínado al lenguaje y matices del sector inmobiliario: operaciones de venta, alquiler, inversión y coliving.",
                },
              ].map((feature) => (
                <motion.div
                  key={feature.icon.toString()}
                  variants={fadeUp}
                  className="rounded-3xl bg-card-strong/80 p-6 hover:bg-card-strong/90 transition-colors duration-200"
                >
                  <Card className="rounded-3xl bg-card-strong/80">
                    <CardContent className="p-5">
                      <p className="text-sm text-muted-foreground">{feature.title}</p>
                      <p className="mt-3 text-sm font-medium text-foreground">{feature.description}</p>
                    </CardContent>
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
                    <p className="text-xs uppercase tracking-[0.24em] text-teal-300">Live monitor</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold">Centro de señales</h3>
                  </div>
                  <Badge className="bg-teal-400/14 text-teal-100">Telegram activo</Badge>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-slate-400">Fuentes activas</p>
                    <p className="mt-2 text-3xl font-semibold">Reddit, Tablón de Anuncios</p>
                    <p className="mt-1 text-sm text-slate-400">(Milanuncios disponible próximamente)</p>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-slate-400">Filtrado de ruido</p>
                    <p className="mt-2 text-3xl font-semibold">87%</p>
                    <p className="mt-1 text-sm text-slate-400">Solo alertas útiles para el equipo</p>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-slate-400">Enfoque vertical</p>
                    <p className="mt-2 text-3xl font-semibold">Sector inmobiliario</p>
                    <p className="mt-1 text-sm text-slate-400">Venta, alquiler e inversión</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.section id="como-funciona" className="mb-24">
            <SectionHeading
              eyebrow="Cómo funciona"
              title="Automatiza la vigilancia del mercado con un flujo pensado para captar primero."
              description="Solo añades una URL. OportunidadBot transforma, monitoriza, clasifica y alerta sin intervención manual."
              align="center"
            />
            <motion.div
              className="mt-12 grid gap-5 lg:grid-cols-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerGroup}
            >
              {[
                {
                  icon: Globe,
                  title: "Añade una fuente",
                  description:
                    "Introduce la URL de la web o búsqueda que quieras vigilar. OportunidadBot se encarga del resto.",
                },
                {
                  icon: Radar,
                  title: "La convertimos en feed",
                  description:
                    "Transformamos la URL en un RSS compatible mediante RSSHub para monitorizar cambios cada pocos minutos.",
                },
                {
                  icon: Bot,
                  title: "La IA analiza contexto",
                  description:
                    "El sistema interpreta intención, ubicación, tipo de operación y valor potencial para descartar ruido.",
                },
                {
                  icon: ShieldCheck,
                  title: "Recibes solo oportunidades",
                  description:
                    "Telegram te avisa en tiempo real cuando aparece una oportunidad inmobiliaria relevante y con intención real.",
                },
              ].map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.title}
                    variants={fadeUp}
                    className="group rounded-3xl border border-border bg-card-strong/80 p-6 hover:bg-card-strong/90 transition-colors duration-200"
                  >
                    <Card className="h-full rounded-[1.75rem]">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="text-sm text-muted-foreground">Paso {index + 1}</span>
                        </div>
                        <CardTitle>{step.title}</CardTitle>
                        <CardDescription>{step.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section id="beneficios" className="mb-24">
            <SectionHeading
              eyebrow="Beneficios"
              title="Una ventaja operativa clara para equipos que compiten por velocidad y calidad de captación."
              description="La propuesta no es leer más publicaciones, sino actuar antes y con mejor contexto."
            />
            <motion.div
              className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerGroup}
            >
              {[
                {
                  icon: Globe,
                  title: "Monitorización de fuentes",
                  description:
                    "Transformamos cualquier fuente online (Reddit, foros, Tablón de Anuncios) en un feed RSS compatible para vigilancia continua.",
                },
                {
                  icon: Radar,
                  title: "Filtrado por IA",
                  description:
                    "Nuestra IA vertical inmobiliaria analiza intención, ubicación y operación para descartar ruido y dejar solo oportunidades reales.",
                },
                {
                  icon: Bot,
                  title: "Alertas en Telegram",
                  description:
                    "Recibe notificaciones instantáneas por Telegram solo cuando se detecta una oportunidad que encaja con tu perfil de búsqueda.",
                },
                {
                  icon: ShieldCheck,
                  title: "Enfoque vertical",
                  description:
                    "El producto está afínado al lenguaje y matices del sector inmobiliario: operaciones de venta, alquiler, inversión y coliving.",
                },
              ].map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <motion.div
                    key={benefit.icon.toString()}
                    variants={fadeUp}
                    className="group rounded-3xl border border-border bg-card-strong/80 p-6 hover:bg-card-strong/90 transition-colors duration-200"
                  >
                    <Card className="h-full rounded-[1.75rem] bg-card-strong/85">
                      <CardHeader>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-foreground">
                          <Icon className="h-5 w-5" />
                        </div>
                        <CardTitle>{benefit.title}</CardTitle>
                        <CardDescription>{benefit.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section className="mb-24">
            <SectionHeading
              eyebrow="Casos de uso"
              title="Diseñado para perfiles que viven de detectar señales antes de que se conviertan en oportunidad pública."
              description="El producto se adapta a distintas operativas dentro del mismo vertical inmobiliario."
              align="center"
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {[
                {
                  title: "Agencias inmobiliarias",
                  description: "Detectan nuevos inmuebles y oportunidades antes que la competencia usando IA para filtrar ruido.",
                  icon: Globe,
                },
                {
                  title: "Captadores e inversores",
                  description: "Reciben señales rápidas para evaluar operaciones con margen y evitar pérdidas por descoordinación del mercado.",
                  icon: Radar,
                },
                {
                  title: "Personal shoppers inmobiliarios",
                  description: "Configuran fuentes personalizadas para encontrar propiedades que coincidan con criterios de cliente.",
                  icon: Bot,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <Card key={item.title} className="rounded-[1.75rem]">
                    <CardHeader>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CardTitle>{item.title}</CardTitle>
                      <CardDescription>{item.description}</CardDescription>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </motion.section>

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
              {[
                {
                  name: "Starter",
                  price: "9.90€",
                  description: "Para profesionales que quieren validar una fuente crítica.",
                  features: ["Hasta 3 fuentes", "Alertas por Telegram", "IA vertical inmobiliaria"],
                  featured: false,
                },
                {
                  name: "Professional",
                  price: "24.90€",
                  description: "Pensado para equipos comerciales que necesitan cobertura diaria.",
                  featured: true,
                  features: ["Hasta 15 fuentes", "Prioridad en procesamiento", "Panel de oportunidades"],
                },
                {
                  name: "Enterprise",
                  price: "79.90€",
                  description: "Para agencias y redes con mayor volumen y necesidades avanzadas.",
                  featured: false,
                  features: ["Fuentes ilimitadas", "Equipos y permisos", "Soporte prioritario y onboarding"],
                },
              ].map((plan) => (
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
                          <span>{feature}</span>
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