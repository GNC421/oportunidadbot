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
} as const;

export function isRealUrl(value: string) {
  return /^https?:\/\//.test(value);
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
