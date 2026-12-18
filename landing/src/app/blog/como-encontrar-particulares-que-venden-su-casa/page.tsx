"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Globe, Mail, MessageSquare } from "lucide-react";
import { pushArticleView, pushCtaClick } from "@/lib/analytics";

export default function BlogPostPage() {
  useEffect(() => {
    pushArticleView({ article_slug: "como-encontrar-particulares-que-venden-su-casa" });
  }, []);

  return (
    <main className="relative overflow-hidden">
      <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 pb-16 pt-6 sm:px-8 lg:px-10">
        {/* Header */}
        <header className="sticky top-4 z-30 mb-12">
          <div className="glass-panel mx-auto flex max-w-4xl items-center justify-between rounded-full px-5 py-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold">OportunidadBot</p>
                <p className="text-xs text-muted-foreground">IA para oportunidades inmobiliarias</p>
              </div>
            </Link>
          </div>
        </header>

        {/* Blog Post */}
        <article className="blog-post mx-auto mb-16 max-w-3xl">
          <Badge className="mb-4 w-fit gap-2 px-4 py-1.5 text-sm" variant="accent">
            Blog
          </Badge>

          <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl text-foreground">
            Cómo encontrar particulares que venden su casa (guía)
          </h1>

          <p className="mt-4 text-lg text-muted-foreground">
            Descubre los métodos probados para identificar a los propietarios que venden directamente sin pasar por agencias.
          </p>

          <div className="mt-8 space-y-6 text-base text-muted-foreground">
            <p>
              Encontrar particulares que venden su casa es una de las claves para construir tu red de captación inmobiliaria.
              A diferencia de los inmuebles en venta por agencias, las oportunidades de particulares suelen tener menor competencia y precios más atractivos para el comprador final o el inversor.
            </p>

            <h2 className="text-2xl font-semibold text-foreground">1. Fuentes de confianza</h2>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Tablón de Anuncios de Facebook y grupos locales</strong> - Busca publicaciones con palabras clave como "venta", "vendo", "alquiler"</li>
              <li><strong>Portales de propiedades en venta por particulares</strong> - Ideal, Fotocasa, Yaema, Milanuncios</li>
              <li><strong>Reddit y foros locales</strong> - Subreddits como r/Madrid, r/Barcelona o la sección de Venta de inmuebles</li>
            </ul>

            <h2 className="text-2xl font-semibold text-foreground">2. Señales de intención de venta</h2>
            <p>Detecta rápidamente si un anuncio proviene de un particular:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Publicación directa del propietario (sin agencia intermediando)</li>
              <li>Fotos personales del inmueble o de la vivienda habitual</li>
              <li>Tono personal en la descripción: "Me encantaría vender...", "Vendo mi piso..."</li>
            </ul>

            <h2 className="text-2xl font-semibold text-foreground">3. Cómo contactar</h2>
            <p>Enfócate en proporcionar valor desde el primer mensaje:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Ofrece información sobre el mercado actual</li>
              <li>Pregunta por circunstancias de la venta</li>
              <li>Comparte comparativas de precios sin presionar</li>
            </ul>

            <h2 className="text-2xl font-semibold text-foreground">4. Automatización con IA</h2>
            <p>OportunidadBot puede ayudarte:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Monitorizar fuentes online continuamente</li>
              <li>Clasificar automáticamente propiedades de particulares</li>
              <li>Filtrar por intención de venta real vs. solo curiosidad</li>
              <li>Enviar alertas por Telegram cuando aparece una nueva oportunidad</li>
            </ul>
          </div>

          <Card className="mt-12 rounded-2xl border-border bg-card-strong/80">
            <CardHeader>
              <CardTitle>Conecta con OportunidadBot</CardTitle>
              <CardDescription>
                Únete a la lista prioritaria de lanzamiento
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget as HTMLFormElement;
                const formData = new FormData(form);
                const motivo = String(formData.get("topic") ?? "").trim() || "acceso";
                pushCtaClick({ cta_location: "blog-article" });
                pushArticleView({ article_slug: "como-encontrar-particulares-que-venden-su-casa" });
              }}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium text-foreground">Nombre <span className="text-red-400">*</span></label>
                    <input
                      type="text"
                      name="name"
                      className="mt-1.5 w-full rounded-xl border border-border bg-card/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20"
                      placeholder="Tu nombre"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Email <span className="text-red-400">*</span></label>
                    <input
                      type="email"
                      name="email"
                      className="mt-1.5 w-full rounded-xl border border-border bg-card/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20"
                      placeholder="tu@email.com"
                      required
                    />
                  </div>
                </div>
                <select
                  name="topic"
                  className="mt-4 w-full rounded-xl border border-border bg-card/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20"
                  defaultValue="acceso"
                >
                  <option value="acceso">Solicitar acceso anticipado</option>
                  <option value="planes">Dudas sobre planes</option>
                </select>
                <Button type="submit" size="lg" className="mt-4 w-full rounded-xl font-semibold">
                  Solicitar acceso anticipado
                </Button>
              </form>
            </CardContent>
          </Card>
        </article>

        {/* Footer */}
        <footer className="border-t border-border py-8 text-sm text-muted-foreground">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                <Globe className="h-5 w-5" />
              </div>
              <p className="font-display text-base font-semibold text-foreground">OportunidadBot</p>
            </Link>
            <div className="flex flex-wrap gap-5">
              <Link href="/blog" className="transition hover:text-foreground">Blog</Link>
              <Link href="/precios" className="transition hover:text-foreground">Precios</Link>
            </div>
          </div>
        </footer>
      </section>
    </main>
  );
}