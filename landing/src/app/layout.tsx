import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { siteConfig } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "OportunidadBot: Monitoriza oportunidades inmobiliarias con IA y alertas Telegram",
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "software captación inmobiliaria",
    "monitorización oportunidades inmobiliarias",
    "alertas inmobiliarias Telegram",
    "IA inmobiliaria",
    "captar propietarios",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "OportunidadBot: Detecta oportunidades inmobiliarias antes que la competencia",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "OportunidadBot: Monitoriza y recibe alertas de oportunidades inmobiliarias",
    description: siteConfig.description,
  },
  icons: {
    icon: "/icon",
    apple: "/apple-icon",
  },
};

// --- JSON-LD Generators ---

function getOrganizationJsonLd() {
  const org = siteConfig.organization;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: org.name,
    legalName: org.legalName,
    url: org.url,
    logo: org.logo,
    description: siteConfig.description,
    sameAs: org.sameAs.filter(Boolean),
    contactPoint: org.contactPoint,
  };
}

function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

function getSoftwareApplicationJsonLd() {
  const sw = siteConfig.software;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: sw.name,
    applicationCategory: sw.applicationCategory,
    operatingSystem: sw.operatingSystem,
    description: sw.description,
    offers: sw.offers,
    url: siteConfig.url,
  };
}

const faqsForJsonLd = [
  {
    question: "¿Necesito conocimientos técnicos para configurarlo?",
    answer:
      "No. El objetivo del producto es que solo tengas que pegar una URL y empezar a recibir alertas relevantes.",
  },
  {
    question: "¿Qué tipo de fuentes puede monitorizar?",
    answer:
      "Cualquier fuente compatible con RSSHub o transformable a un feed RSS, incluyendo plataformas como Reddit, Milanuncios o Tablón de Anuncios.",
  },
  {
    question: "¿OportunidadBot notifica todo lo que encuentra?",
    answer:
      "No. La propuesta de valor es filtrar ruido y avisarte solo de publicaciones que la IA considere oportunidades inmobiliarias reales.",
  },
  {
    question: "¿Ya está disponible para contratar?",
    answer:
      "Todavía no. Esta landing está orientada a captar interesados para acceso anticipado antes del lanzamiento oficial.",
  },
];

function getFAQPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqsForJsonLd.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5XB3777S"
          strategy="beforeInteractive"
        />
        <Script
          id="gtm-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getOrganizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getWebsiteJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getSoftwareApplicationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQPageJsonLd()) }}
        />
      </body>
    </html>
  );
}

