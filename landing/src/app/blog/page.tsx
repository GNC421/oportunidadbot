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
import { Globe, ShieldCheck, Clock3, Search, Folder, Sparkles, Check } from "lucide-react";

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

// Artículos estáticos aprobados — sin fechas, autorías ni datos ficticios.
// Estos representan clusters editoriales del roadmap y son contenido evergreen.
const blogPosts = [
  {
    slug: "como-encontrar-particulares-que-venden-su-casa",
    title: "Cómo encontrar particulares que venden su casa (guía)",
    description:
      "Guía práctica para detectar propietarios que venden sin intermediarios: fuentes, señales de intención y método para llegar antes que tu competencia.",
  },
  {
    slug: "captacion-inmobiliaria-estrategias-detectar-oportunidades",
    title: "Captación inmobiliaria: estrategias para detectar oportunidades antes que la competencia",
    description:
      "Estrategias de captación inmobiliaria para detectar oportunidades antes: ampliar fuentes, definir señales, reducir tiempo de reacción y priorizar contactos.",
  },
  {
    slug: "automatizacion-fuentes-online-alertas-inteligentes",
    title: "Automatización de fuentes online: de la vigilancia manual a las alertas inteligentes",
    description:
      "Evergreen: cómo pasar de la revisión puntual de publicaciones a un flujo continuo de monitorización con RSS y herramientas IA.",
  },
  {
    slug: "ia-filtrar-ruido-detectar-oportunidades-inmobiliarias",
    title: "Cómo la IA filtra ruido y detecta oportunidades inmobiliarias reales",
    description:
      "Evergreen: el funcionamiento interno de la clasificación por IA, intención de venta y los matices del sector que el modelo ha aprendido.",
  },
  {
    slug: "monitorizacion-mercado-inmobiliario-tiempo-real",
    title: "Monitorización de mercado inmobiliario en tiempo real",
    description:
      "Evergreen: fuentes compatibles, frecuencia de chequeo, KPIs y qué señales vale la pena seguir para actuar antes que la competencia.",
  },
];

export default function BlogPage() {
  const noPosts = blogPosts.length === 0;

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
              <a href="/" className="transition hover:text-foreground">Home</a>
              <Link passHref href="/precios" className="transition hover:text-foreground">Precios
              </Link>
              <Link passHref href="/about" className="transition hover:text-foreground">Sobre nosotros</Link>
            </nav>
          </div>
        </header>

        <section className="grid flex-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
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
              Blog de OportunidadBot
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground sm:text-xl"
            >
              Artículos evergreen sobre captación inmobiliaria, automatización de fuentes, inteligencia artificial para oportunidades y alertas por Telegram para profesionales del sector.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <a href="/#contacto">Quiero acceso anticipado</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link passHref href="/precios" className="transition hover:text-foreground">
                  Ver planes
                </Link>
              </Button>
            </motion.div>

            <motion.div
              variants={staggerGroup}
              className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {noPosts && (
                <div className="rounded-3xl border border-border bg-card-strong/80 p-8 text-center">
                  <p className="text-xl text-muted-foreground">
                    No hay artículos publicados aún. Mantente atento para nuevas guías evergreen.
                  </p>
                </div>
              )}

              {blogPosts.map((post) => (
                <motion.div
                  key={post.slug}
                  variants={fadeUp}
                  className="group rounded-3xl border border-border bg-card-strong/80 p-6 hover:bg-card-strong/90 transition-colors duration-200"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-3 group-hover:underline"
                  >
                    <h3 className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm text-slate-400 line-clamp-2">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-slate-500">{post.slug}</span>
                    <Button asChild size="sm">
                      <Link href={`/blog/${post.slug}`}>Leer</Link>
                    </Button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.12 }}
            className="relative w-full max-w-100%"
          >
            <div className="grid-surface glass-panel relative overflow-hidden rounded-[2rem] p-4 sm:p-6">
              <div className="absolute inset-x-10 top-0 h-32 rounded-full bg-primary/10 blur-3xl" />
              <div className="relative rounded-[1.6rem] border border-white/40 bg-slate-950 p-5 text-slate-50 shadow-2xl shadow-slate-950/20">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-teal-300">Categorías</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold">Artículos evergreen</h3>
                  </div>
                  <Badge className="bg-teal-400/14 text-teal-100">Sin fecha</Badge>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-slate-400">Enfoque</p>
                    <p className="mt-2 text-3xl font-semibold">Evergreen</p>
                    <p className="mt-1 text-sm text-slate-400">
                      Contenido atemporal, actualizable sin depender de la fecha de publicación.
                    </p>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-slate-400">Formato</p>
                    <p className="mt-2 text-3xl font-semibold">Artículos</p>
                    <p className="mt-1 text-sm text-slate-400">
                      Sin autorías ficticias ni datos de momento. Solo conocimiento útil.
                    </p>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-slate-400">Acceso</p>
                    <p className="mt-2 text-3xl font-semibold">Publico</p>
                    <p className="mt-1 text-sm text-slate-400">
                      Todos los artículos son accesibles sin necesidad de registrarse.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
        <section id="precios" className="mb-24">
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
        </section>
      </section>
    </main>
  );
}