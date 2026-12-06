import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Globe, ShieldCheck, Clock3, Search, Folder } from "lucide-react";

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
});

// Artículos estáticos aprobados — sin fechas, autorías ni datos ficticios.
// Estos representan clusters editoriales del roadmap y son contenido evergreen.
const blogPosts = [
  {
    slug: "captacion-inmobiliaria",
    title: "Captación inmobiliaria: estrategias para detectar oportunidades antes que la competencia",
    description:
      "Guía evergreen sobre los fundamentos de la captación en el sector inmobiliario y cómo la automatización puede amplificar tus resultados.",
  },
  {
    slug: "automatizacion-fuentes",
    title: "Automatización de fuentes online: de la vigilancia manual a las alertas inteligentes",
    description:
      "Evergreen: cómo pasar de la revisión puntual de publicaciones a un flujo continuo de monitorización con RSS y herramientas IA.",
  },
  {
    slug: "ia-oportunidades",
    title: "Cómo la IA filtra ruido y detecta oportunidades inmobiliarias reales",
    description:
      "Evergreen: el funcionamiento interno de la clasificación por IA, intención de venta y los matices del sector que el modelo ha aprendido.",
  },
  {
    slug: "monitor-mercado",
    title: "Monitorización de mercado inmobiliario en tiempo real",
    description:
      "Evergreen: fuentes compatibles, frecuencia de chequeo y qué señales vale la pena seguir vs. cuáles ignorar.",
  },
  {
    slug: "alertas-telegram",
    title: "Configura y optimiza alertas por Telegram para tu flujo de trabajo",
    description:
      "Evergreen: mejores prácticas para recibir oportunidades sin saturar tu canal y cómo afinar el filtrado según tu perfil de búsqueda.",
  },
];

export const metadata = {
  title: "Blog de OportunidadBot | Guías y artículos sobre captación inmobiliaria",
  description:
    "Artículos evergreen sobre captación inmobiliaria, automatización de fuentes, inteligencia artificial para oportunidades y alertas por Telegram para profesionales del sector.",
  // canonical se generará dinámicamente o usaremos la raíz /blog
};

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
              <Link href="/precios" className="transition hover:text-foreground">Precios</a>
              <Link href="/about" className="transition hover:text-foreground">Sobre nosotros</a>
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
                <a href="#contacto">Quiero acceso anticipado</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/precios">Ver planes</Link>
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
                    <Small className="text-xs text-slate-500">
                      {post.slug}
                    </Small>
                    <Button asChild size="sm">
                      <Read className="h-3.5 w-3.5" />
                      Leer
                    </Button>
                  </div>
                </div>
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
          </motion.div>
        </section>
      </section>
    </main>
  );
}

// Componente pequeño para mostrar el slug o metadata del artículo
function Small({ children }: { children: React.ReactNode }) {
  return <span>{children}</span>;
}