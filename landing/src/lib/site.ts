// Shared site-wide constants for metadata, canonical URLs and structured data.

const FALLBACK_SITE_URL = "https://oportunidadbot.com";

function normalizeUrl(url: string) {
  return url.replace(/\/+$/, "");
}

export const siteConfig = {
  name: "OportunidadBot",
  tagline: "IA para oportunidades inmobiliarias",
  url: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL ?? FALLBACK_SITE_URL),
  description:
    "Monitoriza fuentes online (Reddit, Milanuncios, foros) y recibe alertas por Telegram cuando la IA detecta oportunidades inmobiliarias reales. Acceso anticipado para agencias y captadores.",
  locale: "es_ES",
  links: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
  },
  organization: {
    name: "OportunidadBot",
    legalName: "OportunidadBot",
    url: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL ?? FALLBACK_SITE_URL),
    logo: `${normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL ?? FALLBACK_SITE_URL)}/icon`,
    sameAs: [
      "https://www.linkedin.com/in/guillermo-n%C3%BA%C3%B1ez-cano/",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+34-657-782-271",
      contactType: "personal service",
      availableLanguage: ["Spanish"],
      areaServed: "ES",
    },
  },
  software: {
    name: "OportunidadBot",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "9.90",
      priceCurrency: "EUR",
      availability: "https://schema.org/PreOrder",
      url: `${normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL ?? FALLBACK_SITE_URL)}/#contacto`,
    },
    description:
      "Monitoriza fuentes online (Reddit, Milanuncios, foros) y recibe alertas por Telegram cuando la IA detecta oportunidades inmobiliarias reales.",
  },
  pricingPlans: {
    Starter: {
      name: "Starter",
      price: "9.90€",
      description: "Para profesionales que quieren validar una fuente crítica.",
      features: ["Hasta 3 fuentes", "Alertas por Telegram", "IA vertical inmobiliaria"],
      featured: false,
    },
    Professional: {
      name: "Professional",
      price: "24.90€",
      description: "Pensado para equipos comerciales que necesitan cobertura diaria.",
      featured: true,
      features: ["Hasta 15 fuentes", "Prioridad en procesamiento", "Panel de oportunidades"],
    },
    Enterprise: {
      name: "Enterprise",
      price: "79.90€",
      description: "Para agencias y redes con mayor volumen y necesidades avanzadas.",
      featured: false,
      features: ["Fuentes ilimitadas", "Equipos y permisos", "Soporte prioritario y onboarding"],
    },
  } as const,
} as const;

export function isRealUrl(value: string) {
  return /^https?:\/\//.test(value);
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
