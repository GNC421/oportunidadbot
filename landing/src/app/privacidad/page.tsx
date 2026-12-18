import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad | OportunidadBot",
  description:
    "Cómo tratamos los datos personales en OportunidadBot: información que recopilamos, finalidad, base legal, derechos y contacto del responsable.",
  alternates: {
    canonical: "/privacidad",
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/privacidad`,
    title: "Política de privacidad | OportunidadBot",
    description:
      "Cómo tratamos los datos personales en OportunidadBot: información que recopilamos, finalidad, base legal, derechos y contacto del responsable.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacidadPage() {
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
        Política de privacidad
      </h1>

      <p className="mt-4 text-sm text-muted-foreground">
        Última actualización: {new Date().toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" })}
      </p>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="text-2xl font-semibold">1. Responsable del tratamiento</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            El responsable del tratamiento de los datos personales es:
          </p>
          <div className="mt-3 space-y-1 text-base leading-7 text-muted-foreground">
            <p><strong>Identidad:</strong> Guillermo Núñez</p>
            <p><strong>Domicilio:</strong> España</p>
            <p><strong>Contacto:</strong> <a href="mailto:privacidad@oportunidadbot.com" className="underline hover:text-primary">privacidad@oportunidadbot.com</a></p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">2. Qué datos tratamos y cómo los obtenemos</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Tratamos exclusivamente los datos que nos facilitas voluntariamente al solicitar acceso anticipado a través del formulario de contacto:
          </p>
          <ul className="mt-3 space-y-2 text-base leading-7 text-muted-foreground list-disc list-inside">
            <li>Nombre y apellidos</li>
            <li>Dirección de correo electrónico</li>
            <li>Empresa (opcional)</li>
            <li>Ciudad</li>
            <li>Teléfono (opcional)</li>
          </ul>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            No recopilamos datos de navegación, cookies de análisis ni datos de terceros en esta fase. El uso de Google Analytics 4 y Google Tag Manager se rige por sus respectivas políticas y se configura con consentimiento previo cuando la normativa lo exija.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">3. Finalidad y base legal del tratamiento</h2>
          <div className="mt-3 space-y-4 text-base leading-7 text-muted-foreground">
            <div>
              <p className="font-medium">Gestión de solicitudes de acceso anticipado</p>
              <p>Tratamos tus datos para responder a tu solicitud, informarte sobre el lanzamiento y enviarte comunicaciones relacionadas con el producto.</p>
              <p className="text-sm"><strong>Base legal:</strong> Consentimiento del interesado (Art. 6.1.a RGPD).</p>
            </div>
            <div>
              <p className="font-medium">Comunicaciones comerciales</p>
              <p>Si lo autorizas, podremos enviarte información sobre actualizaciones, planes y funcionalidades de OportunidadBot.</p>
              <p className="text-sm"><strong>Base legal:</strong> Consentimiento del interesado (Art. 6.1.a RGPD) / Interés legítimo (Art. 6.1.f RGPD) para clientes.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">4. Destinatarios y transferencias internacionales</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Tus datos no se ceden a terceros, salvo obligación legal. Los proveedores de servicios técnicos (hosting, formularios, email) actúan como encargados de tratamiento bajo contrato y con garantías adecuadas. No se realizan transferencias internacionales de datos fuera del EEE en esta fase.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">5. Plazo de conservación</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Conservaremos tus datos mientras mantengas tu solicitud de acceso anticipado activa y, posteriormente, durante los plazos legales de prescripción de responsabilidades (máximo 5 años según legislación mercantil y fiscal) o hasta que ejerzas tu derecho de supresión.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">6. Tus derechos</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Puedes ejercer en cualquier momento los siguientes derechos ante el responsable:
          </p>
          <ul className="mt-3 space-y-2 text-base leading-7 text-muted-foreground list-disc list-inside">
            <li><strong>Acceso:</strong> Saber qué datos tratamos y cómo.</li>
            <li><strong>Rectificación:</strong> Corregir datos inexactos o incompletos.</li>
            <li><strong>Supresión:</strong> Solicitar la eliminación de tus datos.</li>
            <li><strong>Limitación:</strong> Restringir el tratamiento en determinados supuestos.</li>
            <li><strong>Portabilidad:</strong> Recibir tus datos en formato estructurado.</li>
            <li><strong>Oposición:</strong> Oponerte al tratamiento por interés legítimo o marketing directo.</li>
          </ul>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Para ejercerlos, envía un correo a <a href="mailto:privacidad@oportunidadbot.com" className="underline hover:text-primary">privacidad@oportunidadbot.com</a> indicando el derecho que quieres ejercer y adjuntando copia de tu DNI o documento equivalente. Responderemos en el plazo máximo de un mes.
          </p>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Si consideras que el tratamiento no se ajusta a la normativa, puedes presentar una reclamación ante la <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">Agencia Española de Protección de Datos (AEPD)</a>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">7. Medidas de seguridad</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Aplicamos medidas técnicas y organizativas apropiadas para proteger tus datos personales contra acceso no autorizado, alteración, divulgación o destrucción, conforme al estado de la técnica y la naturaleza de los datos.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">8. Cambios en esta política</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Podemos actualizar esta política para reflejar cambios en el tratamiento o en la normativa. La versión vigente estará siempre accesible en esta URL con la fecha de última actualización indicada al inicio.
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