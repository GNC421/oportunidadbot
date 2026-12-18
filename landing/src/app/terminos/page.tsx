import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y condiciones | OportunidadBot",
  description:
    "Condiciones de uso del servicio OportunidadBot: acceso anticipado, suscripción, responsabilidades, propiedad intelectual y resolución de controversias.",
  alternates: {
    canonical: "/terminos",
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/terminos`,
    title: "Términos y condiciones | OportunidadBot",
    description:
      "Condiciones de uso del servicio OportunidadBot: acceso anticipado, suscripción, responsabilidades, propiedad intelectual y resolución de controversias.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TerminosPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col px-6 py-12 sm:px-8 lg:px-10">
      <Link
        href="/"
        className="mb-10 inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver a OportunidadBot
      </Link>

      <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl">
        Términos y condiciones de uso
      </h1>

      <p className="mt-4 text-sm text-muted-foreground">
        Última actualización: {new Date().toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" })}
      </p>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="text-2xl font-semibold">1. Objeto y aceptación</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            El presente documento regula el acceso y uso del sitio web <strong>oportunidadbot.com</strong> y los servicios ofrecidos bajo la marca <strong>OportunidadBot</strong> (en adelante, "el Servicio" o "la Plataforma").
          </p>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Al utilizar el Servicio, aceptas plenamente y sin reservas los presentes Términos y Condiciones. Si no estás de acuerdo, no debes utilizar el Servicio.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">2. Descripción del servicio</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            OportunidadBot es un servicio SaaS (Software as a Service) que monitoriza fuentes online públicas (Reddit, foros, Tablón de Anuncios y otras compatibles con RSSHub), analiza nuevas publicaciones mediante inteligencia artificial y envía alertas por Telegram cuando detecta oportunidades inmobiliarias relevantes según los criterios configurados por el usuario.
          </p>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            El Servicio se encuentra actualmente en fase de <strong>acceso anticipado</strong> (pre-lanzamiento). Las funcionalidades, precios y condiciones pueden modificarse antes del lanzamiento oficial.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">3. Acceso y registro</h2>
          <div className="mt-3 space-y-4 text-base leading-7 text-muted-foreground">
            <p>Para utilizar el Servicio, el usuario debe:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Ser mayor de edad y tener capacidad legal para contratar.</li>
              <li>Proporcionar información veraz, completa y actualizada en el formulario de solicitud.</li>
              <li>Mantener la confidencialidad de sus credenciales de acceso y notificar cualquier uso no autorizado.</li>
            </ul>
            <p>
              Nos reservamos el derecho de rechazar o cancelar cualquier solicitud de acceso anticipado que no cumpla los requisitos o que sospechemos fraudulenta.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">4. Planes, precios y facturación</h2>
          <div className="mt-3 space-y-4 text-base leading-7 text-muted-foreground">
            <p>El Servicio ofrece tres planes de suscripción mensual (Starter 9,90€, Professional 24,90€, Enterprise 79,90€). Los precios mostrados son <strong>precios de acceso anticipado</strong> y pueden variar antes del lanzamiento oficial.</p>
            <p>La facturación se realizará mensualmente por adelantado. El usuario autoriza el cargo automático en el método de pago registrado.</p>
            <p>No se realizan reembolsos por periodos parciales no utilizados, salvo en los casos previstos por la normativa de consumidores aplicable.</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">5. Propiedad intelectual e industrial</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Todos los derechos de propiedad intelectual e industrial sobre la Plataforma, su código, diseño, marcas, logos, documentación y contenidos (salvo los datos aportados por el usuario) pertenecen exclusivamente a OportunidadBot / Guillermo Núñez.
          </p>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Queda prohibida la reproducción, distribución, comunicación pública, transformación o cualquier otra forma de explotación, total o parcial, sin autorización expresa y por escrito.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">6. Obligaciones del usuario</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            El usuario se compromete a:
          </p>
          <ul className="mt-3 list-disc list-inside space-y-2 text-base leading-7 text-muted-foreground">
            <li>Utilizar el Servicio de forma lícita, de buena fe y conforme a estos Términos.</li>
            <li>No intentar acceder a áreas restringidas, interferir con la seguridad o realizar ingeniería inversa.</li>
            <li>No utilizar el Servicio para actividades ilegales, spam, scraping masivo no autorizado o cualquier uso que perjudique a terceros.</li>
            <li>Respetar los derechos de propiedad intelectual de las fuentes monitorizadas.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">7. Responsabilidad y garantías</h2>
          <div className="mt-3 space-y-4 text-base leading-7 text-muted-foreground">
            <p>OportunidadBot se proporciona <strong>"tal cual"</strong> y <strong>"según disponibilidad"</strong>. No garantizamos que el Servicio sea ininterrumpido, libre de errores, que las alertas sean exhaustivas o que los resultados cumplan expectativas concretas de negocio.</p>
            <p>La información procedente de fuentes terceras (Reddit, foros, etc.) no es generada por nosotros y no nos responsabilizamos de su veracidad, exactitud o actualidad.</p>
            <p>Nuestra responsabilidad total por cualquier reclamación no superará el importe abonado por el usuario en los 12 meses previos (o 100€, lo que sea mayor), salvo en casos de dolo, negligencia grave o responsabilidad por daños personales que no puedan limitarse legalmente.</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">8. Suspensión y terminación</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Podemos suspender o terminar el acceso al Servicio si el usuario incumple estos Términos, realiza un uso abusivo o por necesidades técnicas/operativas. En caso de terminación por nuestra causa, se reembolsará la parte proporcional no disfrutada del último periodo facturado.
          </p>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            El usuario puede cancelar su suscripción en cualquier momento desde su panel de control; el acceso se mantendrá hasta el final del periodo ya pagado.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">9. Legislación aplicable y jurisdicción</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Estos Términos se rigen por la legislación española. Para cualquier controversia derivada de su interpretación o ejecución, las partes se someten a los Juzgados y Tribunales de la ciudad de <strong>Madrid</strong>, con renuncia expresa a cualquier otro fuero que pudiera corresponderles.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">10. Contacto</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Para cualquier duda sobre estos Términos, contacta en: <a href="mailto:legal@oportunidadbot.com" className="underline hover:text-primary">legal@oportunidadbot.com</a>
          </p>
        </section>
      </div>

      <div className="mt-12">
        <Button asChild variant="outline">
          <Link href="/">← Volver a la home</Link>
        </Button>
      </div>
    </main>
  );
}