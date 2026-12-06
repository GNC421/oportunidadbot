import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso legal | OportunidadBot",
  description:
    "Información legal del titular del sitio web OportunidadBot, condiciones de uso, propiedad intelectual y legislación aplicable.",
  alternates: {
    canonical: "/avisolegal",
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/avisolegal`,
    title: "Aviso legal | OportunidadBot",
    description:
      "Información legal del titular del sitio web OportunidadBot, condiciones de uso, propiedad intelectual y legislación aplicable.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AvisoLegalPage() {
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
        Aviso legal
      </h1>

      <p className="mt-4 text-sm text-muted-foreground">
        Última actualización: {new Date().toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" })}
      </p>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="text-2xl font-semibold">1. Datos identificativos del titular</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:
          </p>
          <div className="mt-3 space-y-1 text-base leading-7 text-muted-foreground">
            <p><strong>Denominación social:</strong> Guillermo Núñez</p>
            <p><strong>Nombre comercial:</strong> OportunidadBot</p>
            <p><strong>Domicilio social:</strong> España</p>
            <p><strong>Correo electrónico:</strong> <a href="mailto:legal@oportunidadbot.com" className="underline hover:text-primary">legal@oportunidadbot.com</a></p>
            <p><strong>Sitio web:</strong> <a href="https://oportunidadbot.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">oportunidadbot.com</a></p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">2. Objeto</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            El presente Aviso Legal regula el acceso y uso del sitio web <strong>oportunidadbot.com</strong> (en adelante, "el Sitio Web") que OportunidadBot pone a disposición de los usuarios de Internet.
          </p>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            El acceso al Sitio Web implica la aceptación plena y sin reservas de todas las disposiciones incluidas en este Aviso Legal, así como en la <Link href="/privacidad" className="underline hover:text-primary">Política de privacidad</Link> y los <Link href="/terminos" className="underline hover:text-primary">Términos y condiciones</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">3. Condiciones de acceso y uso</h2>
          <div className="mt-3 space-y-4 text-base leading-7 text-muted-foreground">
            <p>El acceso al Sitio Web es gratuito, salvo en lo relativo al coste de conexión a través de la red de telecomunicaciones suministrada por el proveedor de acceso del usuario.</p>
            <p>El usuario se compromete a hacer un uso diligente del Sitio Web y de los servicios accesibles desde el mismo, con total sujeción a la Ley, a las buenas costumbres y a este Aviso Legal.</p>
            <p>Queda expresamente prohibido:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Utilizar el Sitio Web con fines ilícitos, lesivos o contrarios a la buena fe.</li>
              <li>Introducir o difundir virus informáticos o cualquier otro sistema físico o lógico capaz de provocar daños.</li>
              <li>Intentar acceder, utilizar o manipular los datos de terceros.</li>
              <li>Realizar actividades de scraping, crawling o extracción masiva de datos sin autorización expresa.</li>
              <li>Suprimir, eludir o manipular el "copyright" y demás datos identificativos de los derechos de OportunidadBot.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">4. Propiedad intelectual e industrial</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Todos los contenidos del Sitio Web (textos, imágenes, gráficos, logos, iconos, botones, software, nombres comerciales, marcas, diseños, código fuente, etc.) son propiedad exclusiva de <strong>OportunidadBot / Guillermo Núñez</strong> o de terceros que han autorizado su uso, y están protegidos por las leyes de propiedad intelectual e industrial.
          </p>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Queda prohibida la reproducción, distribución, comunicación pública, transformación o cualquier otra forma de explotación, total o parcial, de los contenidos del Sitio Web sin autorización previa, expresa y por escrito del titular.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">5. Exclusión de garantías y responsabilidad</h2>
          <div className="mt-3 space-y-4 text-base leading-7 text-muted-foreground">
            <p>OportunidadBot no garantiza la disponibilidad y continuidad del funcionamiento del Sitio Web ni de sus servicios, y hará todo lo posible por restablecerlos en caso de interrupción.</p>
            <p>OportunidadBot no se hace responsable de:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Daños derivados de interferencias, omisiones, interrupciones, virus, averías telefónicas o desconexiones en el funcionamiento operativo del sistema.</li>
              <li>Uso indebido que el usuario pueda hacer del Sitio Web.</li>
              <li>Contenidos de terceros enlazados desde el Sitio Web.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">6. Enlaces a terceros</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            El Sitio Web puede contener enlaces a sitios web de terceros. OportunidadBot no asume responsabilidad alguna por el contenido, políticas de privacidad o prácticas de dichos sitios. El acceso a ellos es bajo exclusiva responsabilidad del usuario.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">7. Protección de datos personales</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            El tratamiento de datos personales se rige por lo dispuesto en la <Link href="/privacidad" className="underline hover:text-primary">Política de privacidad</Link>, cumpliendo con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">8. Legislación aplicable y jurisdicción</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            El presente Aviso Legal se interpreta conforme a la legislación española. Para la resolución de cualquier controversia que pueda surgir, las partes se someten a los Juzgados y Tribunales de la ciudad de <strong>Madrid</strong>, con renuncia expresa a cualquier otro fuero.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">9. Contacto</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Para cualquier cuestión relacionada con este Aviso Legal, puedes contactar en: <a href="mailto:legal@oportunidadbot.com" className="underline hover:text-primary">legal@oportunidadbot.com</a>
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