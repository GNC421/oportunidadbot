import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const blogSlugs = [
    "como-encontrar-particulares-que-venden-su-casa",
    "captacion-inmobiliaria-estrategias-detectar-oportunidades",
    "automatizacion-fuentes-online-alertas-inteligentes",
    "ia-filtrar-ruido-detectar-oportunidades-inmobiliarias",
    "monitorizacion-mercado-inmobiliario-tiempo-real",
  ] as const;

  const routes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/software-captacion-inmobiliaria",
    "/precios",
    "/blog",
    "/contacto",
    "/privacidad",
    "/terminos",
    "/avisolegal",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const blogRoutes = blogSlugs.map((slug) => ({
    url: `${siteConfig.url}/blog/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...routes, ...blogRoutes];
}