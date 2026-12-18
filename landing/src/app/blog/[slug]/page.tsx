"use client";

import { use } from "react";
import Link from "next/link";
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
import { Globe, ArrowRight, Check, Sparkles, ShieldCheck, Clock3 } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);

  // Renderizado para el Artículo 1: "como-encontrar-particulares-que-venden-su-casa"
  if (slug === "como-encontrar-particulares-que-venden-su-casa" || slug === "captacion-inmobiliaria") {
    return (
      <main className="relative overflow-hidden">
        <section className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 pb-24 pt-6 sm:px-8 lg:px-10">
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
              <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
                <Link href="/" className="transition hover:text-foreground">Home</Link>
                <Link href="/blog" className="transition hover:text-foreground">Blog</Link>
                <Link href="/precios" className="transition hover:text-foreground">Precios</Link>
              </nav>
            </div>
          </header>

          <article className="prose prose-invert max-w-none">
            <div className="mb-8">
              <Badge variant="accent" className="mb-4 gap-2 px-4 py-1.5 text-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Guía Práctica · TOFU · Informacional
              </Badge>
              <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl text-foreground">
                Cómo encontrar particulares que venden su casa (guía)
              </h1>
              <p className="mt-4 text-xl text-muted-foreground">
                Descubre cómo encontrar particulares que venden su casa: fuentes, señales de intención y un método para llegar antes que tu competencia.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-8 mb-10 border border-border bg-card-strong/80">
              <p className="text-sm font-medium text-foreground">Índice de contenidos</p>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><a href="#por-que" className="hover:text-primary transition-colors">1. Por qué los particulares que venden sin agencia son una oportunidad</a></li>
                <li><a href="#donde" className="hover:text-primary transition-colors">2. Dónde encontrar particulares que venden su casa</a></li>
                <li><a href="#senales" className="hover:text-primary transition-colors">3. Señales de intención</a></li>
                <li><a href="#oportunidadbot" className="hover:text-primary transition-colors">4. Cómo encaja OportunidadBot</a></li>
                <li><a href="#faqs" className="hover:text-primary transition-colors">5. Preguntas frecuentes</a></li>
              </ul>
            </div>

            <h2 id="por-que" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Por qué los particulares que venden sin agencia son una oportunidad
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Encontrar particulares que venden su casa consiste en localizar propietarios que anuncian su vivienda sin intermediarios en portales, foros, redes y tablones, y contactarles antes de que lo haga tu competencia.
            </p>
            <ul className="list-disc pl-6 space-y-3 text-muted-foreground mb-8">
              <li><strong>El valor del particular:</strong> Aún no tiene compromiso con ninguna agencia, suele estar abierto a propuestas y valora la ayuda profesional si se le presenta bien.</li>
              <li><strong>Cualificación previa:</strong> No todos los particulares quieren intermediario; algunos han decidido vender solos. Hay que cualificar antes de invertir tiempo.</li>
              <li><strong>Contexto del mercado español:</strong> Muchos propietarios empiezan publicando por su cuenta y acaban buscando agencia si no venden en un plazo razonable.</li>
            </ul>

            <h2 id="donde" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Dónde encontrar particulares que venden su casa
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Idealista, Fotocasa, Milanuncios, foros especializados y redes sociales locales son las principales fuentes donde detectar propietarios sin intermediarios.
            </p>

            <h2 id="senales" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Señales de intención: cómo saber si alguien quiere vender su piso
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Desde anuncios directos en portales hasta preguntas en foros de barrio sobre cómo valorar un inmueble o si conviene contratar agencia.
            </p>

            <h2 id="oportunidadbot" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Cómo encaja OportunidadBot en este proceso
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              OportunidadBot monitoriza fuentes online (Reddit, Milanuncios, foros, tablones) y envía alertas por Telegram cuando detecta oportunidades inmobiliarias reales, usando IA para filtrar ruido.
            </p>
            <div className="rounded-3xl border border-primary/40 bg-card-strong p-6 sm:p-8 mb-10 shadow-xl">
              <h3 className="text-xl font-semibold text-foreground mb-3">Automatiza tu vigilancia de mercado</h3>
              <p className="text-muted-foreground mb-6">
                Deja de revisar portales manualmente y recibe avisos en tiempo real cuando aparezca una oportunidad en tu zona.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link href="/software-captacion-inmobiliaria">
                    Ver software de captación <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/precios">Ver planes y precios</Link>
                </Button>
              </div>
            </div>

            <h2 id="faqs" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Preguntas frecuentes
            </h2>
            <div className="space-y-4 mb-12">
              <div className="rounded-2xl border border-border bg-card-strong/80 p-5">
                <h4 className="font-semibold text-foreground">¿Dónde puedo encontrar particulares que venden su casa?</h4>
                <p className="mt-2 text-sm text-muted-foreground">En portales de anuncios, foros online, tablones y redes sociales locales combinando fuentes y priorizando señales de intención real.</p>
              </div>
            </div>

            <div className="border-t border-border pt-8 flex flex-wrap gap-4 items-center justify-between">
              <p className="text-sm text-muted-foreground">Guía relacionada: <Link href="/blog/configurar-optimizar-alertas-telegram-flujo-trabajo" className="text-primary hover:underline">Alertas por Telegram</Link></p>
              <Button asChild variant="outline">
                <Link href="/blog">← Volver al blog</Link>
              </Button>
            </div>
          </article>
        </section>
      </main>
    );
  }

  // Renderizado para el Artículo 2: "captacion-inmobiliaria-estrategias-detectar-oportunidades"
  if (slug === "captacion-inmobiliaria-estrategias-detectar-oportunidades" || slug === "ia-oportunidades") {
    return (
      <main className="relative overflow-hidden">
        <section className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 pb-24 pt-6 sm:px-8 lg:px-10">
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
              <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
                <Link href="/" className="transition hover:text-foreground">Home</Link>
                <Link href="/blog" className="transition hover:text-foreground">Blog</Link>
                <Link href="/precios" className="transition hover:text-foreground">Precios</Link>
              </nav>
            </div>
          </header>

          <article className="prose prose-invert max-w-none">
            <div className="mb-8">
              <Badge variant="accent" className="mb-4 gap-2 px-4 py-1.5 text-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Guía Estratégica · TOFU-MOFU · Automatización
              </Badge>
              <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl text-foreground">
                Captación inmobiliaria: estrategias para detectar oportunidades antes que la competencia
              </h1>
              <p className="mt-4 text-xl text-muted-foreground">
                Descubre estrategias de captación inmobiliaria para detectar oportunidades antes que tu competencia: fuentes, señales, velocidad y alertas.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-8 mb-10 border border-border bg-card-strong/80">
              <p className="text-sm font-medium text-foreground">Índice de contenidos</p>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><a href="#por-que-tarde" className="hover:text-primary transition-colors">1. Por qué llegar tarde es el error más caro</a></li>
                <li><a href="#estrategia-1" className="hover:text-primary transition-colors">2. Estrategia 1: Ampliar las fuentes más allá de los portales</a></li>
                <li><a href="#oportunidadbot-2" className="hover:text-primary transition-colors">3. Cómo encaja OportunidadBot</a></li>
              </ul>
            </div>

            <h2 id="por-que-tarde" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Por qué llegar tarde es el error más caro de la captación inmobiliaria
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              La captación inmobiliaria consiste en localizar propietarios con intención real de vender antes de que lo haga tu competencia. Para lograrlo necesitas fuentes diversas, señales claras y un sistema de reacción rápida.
            </p>

            <h2 id="estrategia-1" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Estrategia 1: ampliar las fuentes más allá de los portales
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Explora foros locales, grupos de Facebook, Reddit y tablones digitales donde los propietarios discuten sus opciones de venta.
            </p>

            <h2 id="oportunidadbot-2" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Cómo encaja OportunidadBot en este proceso
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              OportunidadBot monitoriza fuentes online (Reddit, Milanuncios, foros, tablones) y envía alertas por Telegram cuando detecta oportunidades inmobiliarias reales, usando IA para filtrar ruido.
            </p>
            <div className="rounded-3xl border border-primary/40 bg-card-strong p-6 sm:p-8 mb-10 shadow-xl">
              <h3 className="text-xl font-semibold text-foreground mb-3">Llega antes con alertas automáticas</h3>
              <p className="text-muted-foreground mb-6">
                Descubre cómo OportunidadBot puede transformar la captación de tu agencia inmobiliaria.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link href="/software-captacion-inmobiliaria">
                    Ver software de captación <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/precios">Ver planes y precios</Link>
                </Button>
              </div>
            </div>

            <div className="border-t border-border pt-8 flex flex-wrap gap-4 items-center justify-between">
              <p className="text-sm text-muted-foreground">Guía relacionada: <Link href="/blog/configurar-optimizar-alertas-telegram-flujo-trabajo" className="text-primary hover:underline">Alertas por Telegram</Link></p>
              <Button asChild variant="outline">
                <Link href="/blog">← Volver al blog</Link>
              </Button>
            </div>
          </article>
        </section>
      </main>
    );
  }

  // Renderizado para el Artículo 3: "automatizacion-fuentes-online-alertas-inteligentes"
  if (slug === "automatizacion-fuentes-online-alertas-inteligentes" || slug === "automatizacion-fuentes") {
    return (
      <main className="relative overflow-hidden">
        <section className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 pb-24 pt-6 sm:px-8 lg:px-10">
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
              <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
                <Link href="/" className="transition hover:text-foreground">Home</Link>
                <Link href="/blog" className="transition hover:text-foreground">Blog</Link>
                <Link href="/precios" className="transition hover:text-foreground">Precios</Link>
              </nav>
            </div>
          </header>

          <article className="prose prose-invert max-w-none">
            <div className="mb-8">
              <Badge variant="accent" className="mb-4 gap-2 px-4 py-1.5 text-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Guía Especializada · MOFU · Automatización y Alertas
              </Badge>
              <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl text-foreground">
                Automatización de fuentes online: de la vigilancia manual a las alertas inteligentes
              </h1>
              <p className="mt-4 text-xl text-muted-foreground">
                Pasa de la vigilancia manual a las alertas inteligentes: cómo automatizar fuentes online para detectar oportunidades inmobiliarias antes.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-8 mb-10 border border-border bg-card-strong/80">
              <p className="text-sm font-medium text-foreground">Índice de contenidos</p>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><a href="#vigilancia-manual" className="hover:text-primary transition-colors">1. Qué es la vigilancia manual y por qué deja de funcionar</a></li>
                <li><a href="#manual-vs-auto" className="hover:text-primary transition-colors">2. Vigilancia manual vs automatización</a></li>
                <li><a href="#oportunidadbot-3" className="hover:text-primary transition-colors">3. Cómo encaja OportunidadBot</a></li>
              </ul>
            </div>

            <h2 id="vigilancia-manual" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Qué es la vigilancia manual y por qué deja de funcionar
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              La automatización de fuentes online consiste en sustituir la revisión manual y constante de portales, foros y redes por un sistema que monitoriza esas fuentes y te avisa solo cuando detecta algo relevante.
            </p>

            <h2 id="manual-vs-auto" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Vigilancia manual vs automatización: qué cambia exactamente
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Mientras la revisión humana es irregular y no escala, la automatización garantiza constancia, filtrado de ruido y avisos instantáneos para que el captador se centre en cualificar y contactar.
            </p>

            <h2 id="oportunidadbot-3" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Cómo encaja OportunidadBot en este proceso
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              OportunidadBot monitoriza fuentes online (Reddit, Milanuncios, foros, tablones) y envía alertas por Telegram cuando detecta oportunidades inmobiliarias reales, usando IA para filtrar ruido.
            </p>
            <div className="rounded-3xl border border-primary/40 bg-card-strong p-6 sm:p-8 mb-10 shadow-xl">
              <h3 className="text-xl font-semibold text-foreground mb-3">Automatiza tus alertas inmobiliarias</h3>
              <p className="text-muted-foreground mb-6">
                Descubre los planes Starter, Professional y Enterprise y empieza a recibir oportunidades en tiempo real.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link href="/precios">
                    Ver planes y precios <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/software-captacion-inmobiliaria">Ver software</Link>
                </Button>
              </div>
            </div>

            <div className="border-t border-border pt-8 flex flex-wrap gap-4 items-center justify-between">
              <p className="text-sm text-muted-foreground">Guía relacionada: <Link href="/blog/configurar-optimizar-alertas-telegram-flujo-trabajo" className="text-primary hover:underline">Alertas por Telegram</Link></p>
              <Button asChild variant="outline">
                <Link href="/blog">← Volver al blog</Link>
              </Button>
            </div>
          </article>
        </section>
      </main>
    );
  }

  // Renderizado para el Artículo 4: "ia-filtrar-ruido-detectar-oportunidades-inmobiliarias"
  if (slug === "ia-filtrar-ruido-detectar-oportunidades-inmobiliarias" || slug === "ia-oportunidades") {
    return (
      <main className="relative overflow-hidden">
        <section className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 pb-24 pt-6 sm:px-8 lg:px-10">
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
              <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
                <Link href="/" className="transition hover:text-foreground">Home</Link>
                <Link href="/blog" className="transition hover:text-foreground">Blog</Link>
                <Link href="/precios" className="transition hover:text-foreground">Precios</Link>
              </nav>
            </div>
          </header>

          <article className="prose prose-invert max-w-none">
            <div className="mb-8">
              <Badge variant="accent" className="mb-4 gap-2 px-4 py-1.5 text-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Guía Técnica · MOFU · IA y Alertas
              </Badge>
              <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl text-foreground">
                Cómo la IA filtra ruido y detecta oportunidades inmobiliarias reales
              </h1>
              <p className="mt-4 text-xl text-muted-foreground">
                Descubre cómo la IA filtra ruido y detecta oportunidades inmobiliarias reales: criterios de análisis, señales de intención y alertas accionables.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-8 mb-10 border border-border bg-card-strong/80">
              <p className="text-sm font-medium text-foreground">Índice de contenidos</p>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><a href="#que-es-ruido" className="hover:text-primary transition-colors">1. Qué es el ruido en captación inmobiliaria</a></li>
                <li><a href="#que-analiza" className="hover:text-primary transition-colors">2. Qué analiza la IA</a></li>
                <li><a href="#oportunidadbot-4" className="hover:text-primary transition-colors">3. Cómo encaja OportunidadBot</a></li>
              </ul>
            </div>

            <h2 id="que-es-ruido" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Qué es el ruido en captación inmobiliaria
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              El ruido es todo contenido que aparece en tus fuentes y que no es una oportunidad real de captación (alquileres, spam, agencias, preguntas genéricas).
            </p>

            <h2 id="que-analiza" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Qué analiza la IA para distinguir una oportunidad real
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              La IA analiza el contexto de cada resultado —intención, ubicación, tipo de operación y valor potencial— para avisarte solo de lo relevante.
            </p>

            <h2 id="oportunidadbot-4" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Cómo encaja OportunidadBot
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              OportunidadBot monitoriza fuentes online (Reddit, Milanuncios, foros, tablones) y envía alertas por Telegram cuando detecta oportunidades inmobiliarias reales, usando IA para filtrar ruido.
            </p>
            <div className="rounded-3xl border border-primary/40 bg-card-strong p-6 sm:p-8 mb-10 shadow-xl">
              <h3 className="text-xl font-semibold text-foreground mb-3">Automatiza la detección de oportunidades</h3>
              <p className="text-muted-foreground mb-6">
                Descubre los planes Starter, Professional y Enterprise y empieza a recibir alertas filtradas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link href="/precios">
                    Ver planes y precios <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/software-captacion-inmobiliaria">Ver software</Link>
                </Button>
              </div>
            </div>

            <div className="border-t border-border pt-8 flex flex-wrap gap-4 items-center justify-between">
              <p className="text-sm text-muted-foreground">Guía relacionada: <Link href="/blog/configurar-optimizar-alertas-telegram-flujo-trabajo" className="text-primary hover:underline">Alertas por Telegram</Link></p>
              <Button asChild variant="outline">
                <Link href="/blog">← Volver al blog</Link>
              </Button>
            </div>
          </article>
        </section>
      </main>
    );
  }

  // Renderizado para el Artículo 5: "monitorizacion-mercado-inmobiliario-tiempo-real"
  if (slug === "monitorizacion-mercado-inmobiliario-tiempo-real" || slug === "monitor-mercado") {
    return (
      <main className="relative overflow-hidden">
        <section className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 pb-24 pt-6 sm:px-8 lg:px-10">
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
              <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
                <Link href="/" className="transition hover:text-foreground">Home</Link>
                <Link href="/blog" className="transition hover:text-foreground">Blog</Link>
                <Link href="/precios" className="transition hover:text-foreground">Precios</Link>
              </nav>
            </div>
          </header>

          <article className="prose prose-invert max-w-none">
            <div className="mb-8">
              <Badge variant="accent" className="mb-4 gap-2 px-4 py-1.5 text-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Guía Estratégica · MOFU · Mercado y Alertas
              </Badge>
              <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl text-foreground">
                Monitorización de mercado inmobiliario en tiempo real
              </h1>
              <p className="mt-4 text-xl text-muted-foreground">
                Descubre cómo monitorizar el mercado inmobiliario en tiempo real: fuentes, señales, KPIs y alertas para detectar oportunidades antes que tu competencia.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-8 mb-10 border border-border bg-card-strong/80">
              <p className="text-sm font-medium text-foreground">Índice de contenidos</p>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><a href="#que-es-tiempo-real" className="hover:text-primary transition-colors">1. Qué significa "en tiempo real"</a></li>
                <li><a href="#fuentes-mercado" className="hover:text-primary transition-colors">2. Fuentes de monitorización</a></li>
                <li><a href="#oportunidadbot-5" className="hover:text-primary transition-colors">3. Cómo encaja OportunidadBot</a></li>
              </ul>
            </div>

            <h2 id="que-es-tiempo-real" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Qué significa "en tiempo real" en el mercado inmobiliario
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              La monitorización en tiempo real consiste en seguir de forma continua fuentes para detectar cambios de precios, nuevos anuncios y señales de intención en el momento en que aparecen.
            </p>

            <h2 id="fuentes-mercado" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Fuentes para monitorizar el mercado inmobiliario
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Portales clasificados, foros de barrio, tablones digitales, redes sociales y boletines locales.
            </p>

            <h2 id="oportunidadbot-5" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Cómo encaja OportunidadBot
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              OportunidadBot monitoriza fuentes online (Reddit, Milanuncios, foros, tablones) y envía alertas por Telegram cuando detecta oportunidades inmobiliarias reales, usando IA para filtrar ruido.
            </p>
            <div className="rounded-3xl border border-primary/40 bg-card-strong p-6 sm:p-8 mb-10 shadow-xl">
              <h3 className="text-xl font-semibold text-foreground mb-3">Automatiza la monitorización de mercado</h3>
              <p className="text-muted-foreground mb-6">
                Descubre los planes Starter, Professional y Enterprise y empieza a recibir alertas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link href="/precios">
                    Ver planes y precios <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/software-captacion-inmobiliaria">Ver software</Link>
                </Button>
              </div>
            </div>

            <div className="border-t border-border pt-8 flex flex-wrap gap-4 items-center justify-between">
              <p className="text-sm text-muted-foreground">Guía relacionada: <Link href="/blog/configurar-optimizar-alertas-telegram-flujo-trabajo" className="text-primary hover:underline">Alertas por Telegram</Link></p>
              <Button asChild variant="outline">
                <Link href="/blog">← Volver al blog</Link>
              </Button>
            </div>
          </article>
        </section>
      </main>
    );
  }

  // Renderizado para el Artículo 6: "configurar-optimizar-alertas-telegram-flujo-trabajo"
  if (slug === "configurar-optimizar-alertas-telegram-flujo-trabajo" || slug === "alertas-telegram") {
    return (
      <main className="relative overflow-hidden">
        <section className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 pb-24 pt-6 sm:px-8 lg:px-10">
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
              <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
                <Link href="/" className="transition hover:text-foreground">Home</Link>
                <Link href="/blog" className="transition hover:text-foreground">Blog</Link>
                <Link href="/precios" className="transition hover:text-foreground">Precios</Link>
              </nav>
            </div>
          </header>

          <article className="prose prose-invert max-w-none">
            <div className="mb-8">
              <Badge variant="accent" className="mb-4 gap-2 px-4 py-1.5 text-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Guía Técnica · MOFU · Alertas y Bot API
              </Badge>
              <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl text-foreground">
                Configura y optimiza alertas por Telegram para tu flujo de trabajo
              </h1>
              <p className="mt-4 text-xl text-muted-foreground">
                Aprende a configurar y optimizar alertas por Telegram para tu flujo de captación: bot, chat ID, filtros, frecuencia y buenas prácticas.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-8 mb-10 border border-border bg-card-strong/80">
              <p className="text-sm font-medium text-foreground">Índice de contenidos</p>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><a href="#por-que-telegram" className="hover:text-primary transition-colors">1. Por qué Telegram y no email o WhatsApp</a></li>
                <li><a href="#paso-1-bot" className="hover:text-primary transition-colors">2. Paso 1: Crea tu bot en Telegram</a></li>
                <li><a href="#paso-2-chatid" className="hover:text-primary transition-colors">3. Paso 2: Obtén tu chat ID</a></li>
                <li><a href="#paso-3-conecta" className="hover:text-primary transition-colors">4. Paso 3: Conecta el bot a tu sistema</a></li>
                <li><a href="#paso-4-disena" className="hover:text-primary transition-colors">5. Paso 4: Diseña alertas accionables</a></li>
                <li><a href="#paso-5-frecuencia" className="hover:text-primary transition-colors">6. Paso 5: Optimiza frecuencia y formato</a></li>
                <li><a href="#paso-6-limites" className="hover:text-primary transition-colors">7. Paso 6: Evita límites y errores de la API</a></li>
                <li><a href="#encaja-oportunidadbot-6" className="hover:text-primary transition-colors">8. Cómo encaja OportunidadBot</a></li>
                <li><a href="#faqs-6" className="hover:text-primary transition-colors">9. Preguntas frecuentes</a></li>
              </ul>
            </div>

            <h2 id="por-que-telegram" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Por qué Telegram y no email o WhatsApp para tus alertas
            </h2>
            <ul className="list-disc pl-6 space-y-3 text-muted-foreground mb-8">
              <li><strong>Entrega instantánea y sin spam:</strong> El mensaje llega al móvil en el momento sin recalar en carpetas de correo no deseado.</li>
              <li><strong>API gratuita y sencilla:</strong> Crear un bot no requiere aprobación ni coste mensual.</li>
              <li><strong>Formato enriquecido:</strong> Negritas, enlaces y botones interactivos funcionan de forma nativa.</li>
              <li><strong>Multiplataforma:</strong> Móvil, escritorio y web; las alertas te siguen a todas partes.</li>
            </ul>

            <h2 id="paso-1-bot" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Paso 1: crea tu bot en Telegram
            </h2>
            <ol className="list-decimal pl-6 space-y-3 text-muted-foreground mb-8">
              <li>Abre Telegram y busca <code>@BotFather</code>.</li>
              <li>Envía el comando <code>/newbot</code> y sigue las instrucciones.</li>
              <li>Elige un nombre visible (ej. "Alertas Captación") y un usuario que termine en <code>bot</code>.</li>
              <li>BotFather te devolverá un token de acceso (ej. <code>123456789:ABCdefGhIJKlmNoPQRstUvWXyZ</code>). Guárdalo de forma segura.</li>
            </ol>

            <h2 id="paso-2-chatid" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Paso 2: obtén tu chat ID
            </h2>
            <ol className="list-decimal pl-6 space-y-3 text-muted-foreground mb-8">
              <li>Envía cualquier mensaje a tu bot recién creado (ej. "hola" o <code>/start</code>).</li>
              <li>Abre en tu navegador: <code>https://api.telegram.org/bot&lt;TOKEN&gt;/getUpdates</code>.</li>
              <li>Busca el campo <code>"chat":&#123;"id":</code> en el JSON de respuesta; ese número es tu chat ID personal (en grupos suele empezar por <code>-100</code>).</li>
            </ol>

            <h2 id="paso-3-conecta" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Paso 3: conecta el bot a tu sistema de monitorización
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Para enviar mensajes automatizados, tu sistema hace peticiones HTTP POST a <code>https://api.telegram.org/bot&lt;TOKEN&gt;/sendMessage</code> pasando el <code>chat_id</code> y el <code>text</code> formateado.
            </p>

            <h2 id="paso-4-disena" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Paso 4: diseña alertas accionables, no volcados de datos
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Una alerta útil debe incluir el origen, la señal de intención, la ubicación, el enlace directo al resultado y el nivel de prioridad. Evita alertas con solo un enlace sin contexto o notificaciones masivas de ruido.
            </p>

            <h2 id="paso-5-frecuencia" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Paso 5: optimiza la frecuencia y el formato
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Usa tiempo real para señales de alta intención y resúmenes periódicos para el resto. Formatea con negritas y enlaces directos para que la lectura tome segundos.
            </p>

            <h2 id="paso-6-limites" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Paso 6: evita los límites y errores comunes de la API
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Telegram permite 30 mensajes por segundo por bot y 20 mensajes por minuto a un mismo usuario. Errores típicos: token incorrecto, chat ID mal copiado o bot que no ha recibido un mensaje previo del usuario.
            </p>

            <h2 id="encaja-oportunidadbot-6" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Cómo encaja OportunidadBot
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              OportunidadBot monitoriza fuentes online (Reddit, Milanuncios, foros, tablones) y envía alertas por Telegram cuando detecta oportunidades inmobiliarias reales, usando IA para filtrar ruido.
            </p>
            <div className="rounded-3xl border border-primary/40 bg-card-strong p-6 sm:p-8 mb-10 shadow-xl">
              <h3 className="text-xl font-semibold text-foreground mb-3">Recibe alertas directamente en Telegram</h3>
              <p className="text-muted-foreground mb-6">
                Descubre los planes Starter, Professional y Enterprise y empieza a recibir oportunidades en tiempo real.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link href="/precios">
                    Ver planes y precios <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/software-captacion-inmobiliaria">Ver software</Link>
                </Button>
              </div>
            </div>

            <h2 id="faqs-6" className="text-2xl font-semibold text-foreground mt-12 mb-4">
              Preguntas frecuentes
            </h2>
            <div className="space-y-4 mb-12">
              <div className="rounded-2xl border border-border bg-card-strong/80 p-5">
                <h4 className="font-semibold text-foreground">¿Cómo creo un bot de Telegram para recibir alertas?</h4>
                <p className="mt-2 text-sm text-muted-foreground">Busca @BotFather en Telegram, envía /newbot, elige nombre y usuario, y guarda el token. Después envía un mensaje al bot y consulta getUpdates para obtener tu chat ID.</p>
              </div>
              <div className="rounded-2xl border border-border bg-card-strong/80 p-5">
                <h4 className="font-semibold text-foreground">¿Cuántas alertas puedo recibir por Telegram?</h4>
                <p className="mt-2 text-sm text-muted-foreground">Telegram permite 30 mensajes por segundo por bot y 20 mensajes por minuto a un mismo usuario.</p>
              </div>
            </div>

            <div className="border-t border-border pt-8 flex flex-wrap gap-4 items-center justify-between">
              <p className="text-sm text-muted-foreground">Guía relacionada: <Link href="/blog/ia-filtrar-ruido-detectar-oportunidades-inmobiliarias" className="text-primary hover:underline">IA para filtrar ruido</Link></p>
              <Button asChild variant="outline">
                <Link href="/blog">← Volver al blog</Link>
              </Button>
            </div>
          </article>
        </section>
      </main>
    );
  }

  // Fallback genérico para otros slugs
  return (
    <main className="relative overflow-hidden">
      <section className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 pb-24 pt-6">
        <div className="my-auto text-center">
          <Badge variant="accent" className="mb-4">Artículo Evergreen</Badge>
          <h1 className="text-4xl font-semibold text-foreground capitalize">
            {slug.replace(/-/g, " ")}
          </h1>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Este artículo forma parte del roadmap editorial de OportunidadBot. Explora nuestras guías principales o conoce nuestro software de captación.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild>
              <Link href="/blog">Volver al blog</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/software-captacion-inmobiliaria">Ver software</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
