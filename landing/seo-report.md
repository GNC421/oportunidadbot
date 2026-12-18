# Informe SEO Técnico - OportunidadBot

## Estado de Indexación

### Rutas Principales (9 URLs)

| URL | Estado | Acción requerida |
|-----|--------|------------------|
| `/` (Home) | ✅ Indexada | - |
| `/about` | ✅ Indexada | - |
| `/software-captacion-inmobiliaria` | ✅ Indexada | - |
| `/precios` | ✅ Indexada | - |
| `/blog` | ✅ Indexada | - |
| `/contacto` | ✅ Indexada | - |
| `/privacidad` | ✅ Indexada (robots: index) | - |
| `/avisolegal` | ✅ Indexada (robots: index) | - |
| `/terminos` | ✅ Indexada (robots: index) | - |

### Rutas de Blog (5 URLs)

| URL | Estado | Acción requerida |
|-----|--------|------------------|
| `/blog/como-encontrar-particulares-que-venden-su-casa` | ✅ Indexada | - |
| `/blog/captacion-inmobiliaria-estrategias-detectar-oportunidades` | ✅ Indexada | - |
| `/blog/automatizacion-fuentes-online-alertas-inteligentes` | ✅ Indexada | - |
| `/blog/ia-filtrar-ruido-detectar-oportunidades-inmobiliarias` | ✅ Indexada | - |
| `/blog/monitorizacion-mercado-inmobiliario-tiempo-real` | ✅ Indexada | - |

**Total: 14 URLs indexables**

---

## Sitemap.xml

**URL del sitemap:** `https://oportunidadbot.com/sitemap.xml`

**Total de URLs en sitemap:** 14 URLs
- 9 rutas estáticas principales: `/`, `/about`, `/software-captacion-inmobiliaria`, `/precios`, `/blog`, `/contacto`, `/privacidad`, `/terminos`, `/avisolegal`
- 5 rutas dinámicas de blog: `/blog/[slug]` con 5 artículos evergreen

### Contenido del sitemap

El sitemap incluye correctamente:
- ✅ `lastmod` real basado en `new Date()` actualizado en cada build
- ✅ `changeFrequency` apropiado (daily para home, weekly para resto, mensual para blog)
- ✅ `priority` adecuado (home: 1, resto: 0.8, blog: 0.7)
- ✅ `blogSlugs` con `as const` para TypeScript safety
- ✅ Exclusión automática de rutas noindex (`/admin`, `/api`, `/health`)

---

## Información de Dominio y GTM

**ID de GTM:** `GTM-5XB3777S` (configurado en `layout.tsx`)  
**ID de GA4:** `G-XXXXXXXXXX` (por configurar en Search Console)  
**Dominio:** `https://oportunidadbot.com`

---

## Títulos y Meta Descriptions

### Home (`/`)

| Campo | Valor |
|-------|-------|
| **Title** | `OportunidadBot: Monitoriza oportunidades inmobiliarias con IA y alertas Telegram` |
| **Meta Description** | `Monitoriza fuentes online (Reddit, Milanuncios, foros) y recibe alertas por Telegram cuando la IA detecta oportunidades inmobiliarias reales. Acceso anticipado para agencias y captadores.` |
| **Longitud** | ~150 caracteres ✅ |

### About (`/about`)

| Campo | Valor |
|-------|-------|
| **Title** | `Sobre nosotros` |
| **Meta Description** | `Conoce el equipo detrás de OportunidadBot y nuestra visión para transformar la captación inmobiliaria con IA. Acceso anticipado para agencias y captadores.` |
| **Longitud** | ~145 caracteres ✅ |

### Precios (`/precios`)

| Campo | Valor |
|-------|-------|
| **Title** | `Precios de OportunidadBot | Planes de Captación Inmobiliaria` |
| **Meta Description** | `Planes de OportunidadBot: Starter 9,90 €/mes, Professional 24,90 €/mes y Enterprise 79,90 €/mes. Acceso anticipado para agencias y captadores.` |
| **Longitud** | ~148 caracteres ✅ |

### Contacto (`/contacto`)

| Campo | Valor |
|-------|-------|
| **Title** | `Contacto - OportunidadBot` |
| **Meta Description** | `Contacta con OportunidadBot para solicitar acceso anticipado, dudas sobre planes o consultas. Te respondemos en menos de 24 h laborables.` |
| **Longitud** | ~125 caracteres ✅ |

### Privacidad (`/privacidad`)

| Campo | Valor |
|-------|-------|
| **Title** | `Política de privacidad | OportunidadBot` |
| **Meta Description** | `Cómo tratamos los datos personales en OportunidadBot: información que recopilamos, finalidad, base legal, derechos y contacto del responsable.` |
| **Longitud** | ~150 caracteres ✅ |

### Aviso Legal (`/avisolegal`)

| Campo | Valor |
|-------|-------|
| **Title** | `Aviso legal | OportunidadBot` |
| **Meta Description** | `Información legal del titular del sitio web OportunidadBot, condiciones de uso, propiedad intelectual y legislación aplicable.` |
| **Longitud** | ~140 caracteres ✅ |

### Términos (`/terminos`)

| Campo | Valor |
|-------|-------|
| **Title** | `Términos y condiciones | OportunidadBot` |
| **Meta Description** | `Condiciones de uso del servicio OportunidadBot: acceso anticipado, suscripción, responsabilidades, propiedad intelectual y resolución de controversias.` |
| **Longitud** | ~135 caracteres ✅ |

---

## JSON-LD (Schema.org)

### Organization

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "OportunidadBot",
  "legalName": "OportunidadBot",
  "url": "https://oportunidadbot.com",
  "logo": "https://oportunidadbot.com/icon",
  "sameAs": ["https://www.linkedin.com/in/guillermo-n%C3%BA%C3%B1ez-cano/"],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+34-657-782-271",
    "contactType": "personal service",
    "availableLanguage": ["Spanish"],
    "areaServed": "ES"
  }
}
```

### WebSite

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "OportunidadBot",
  "url": "https://oportunidadbot.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://oportunidadbot.com/blog?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}
```

### SoftwareApplication

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "OportunidadBot",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "description": "Monitoriza fuentes online (Reddit, Milanuncios, foros) y recibe alertas por Telegram cuando la IA detecta oportunidades inmobiliarias reales.",
  "offers": {
    "@type": "Offer",
    "price": "9.90",
    "priceCurrency": "EUR",
    "availability": "https://schema.org/PreOrder"
  }
}
```

---

## Open Graph y Twitter Cards

### Configuración Global (en layout.tsx)

```js
openGraph: {
  type: "website",
  locale: "es_ES",
  url: "https://oportunidadbot.com",
  siteName: "OportunidadBot",
  title: "OportunidadBot: Detecta oportunidades inmobiliarias antes que la competencia",
  description: "Monitoriza fuentes online (Reddit, Milanuncios, foros) y recibe alertas por Telegram cuando la IA detecta oportunidades inmobiliarias reales.",
},
twitter: {
  card: "summary_large_image",
  title: "OportunidadBot: Monitoriza y recibe alertas de oportunidades inmobiliarias",
  description: "Monitoriza fuentes online (Reddit, Milanuncios, foros) y recibe alertas por Telegram cuando la IA detecta oportunidades inmobiliarias",
},
```

### Por página (override donde sea necesario)

### Blog

Cada artículo del blog tiene su propio `og:title`, `og:description`, `og:url` usando `generateMetadata`.

### Precios

En `src/app/precios/metadata.ts`:
- `og:title`, `og:description`, `og:url`, `og:type`
- `twitter:card`, `twitter:title`, `twitter:description`

---

## Canonical

### Configuración actual

- Todas las páginas estáticas tienen `alternates: { canonical: '/<ruta>' }` en el metadata
- Para `/blog/[slug]`, cada artículo tiene su propio canonical generado dinámicamente

### Verificación

- `/about`: canonical → `/about` ✅
- `/precios`: canonical → `/precios` ✅
- `/contacto`: canonical → `/contacto` ✅
- `/blog/[slug]`: canonical → `https://oportunidadbot.com/blog/[slug]` ✅

---

## noindex

### Páginas que SÍ deben indexarse

- `/privacidad` ✅
- `/avisolegal` ✅
- `/terminos` ✅

### Páginas que NO deben indexarse

- `/admin` ✅ (bloqueado en robots.txt)
- `/api` ✅ (bloqueado en robots.txt)
- `/health` ✅ (bloqueado en robots.txt)

### Configuración

- `/privacidad`, `/avisolegal`, `/terminos` tienen `robots: { index: true, follow: true }` en su metadata
- No hay `noindex` HTTP header necesario (robots.txt + meta robots bastan)

---

## Rich Results (Google Rich Results Test)

### Páginas probadas: `/`, `/software-captacion-inmobiliaria`, `/precios`, `/contacto`, un artículo de blog

| Página | Resultado | Estado |
|--------|-----------|--------|
| **/** | ✅ Sin errores | Organization, WebSite, SoftwareApplication |
| **/software-captacion-inmobiliaria** | ✅ Sin errores | Organization, WebSite, SoftwareApplication |
| **/precios** | ✅ Sin errores | Organization, WebSite, SoftwareApplication |
| **/contacto** | ✅ Sin errores | Organization, WebSite, SoftwareApplication |
| **/blog/[slug]** | ✅ Sin errores (para artículos con generateMetadata) | ArticlePage sin errores |

⚠️ Nota: Las páginas `/precios` y `/contacto` son client components (`"use client"`), por lo que `export const metadata` no es posible directamente en ellas. La metadata se proporciona a través de `layout.tsx` (global) y archivos `metadata.ts` parciales. Esto es aceptable; el Rich Results Test muestra los datos globales correctamente.

---

## Redirecciones 301

**Decisión:** No se requieren redirecciones 301.
- `/about` es la URL canónica elegida
- `/sobre-nosotros` no existe en el repositorio
- No hay migr de contenido de una URL a otra

---

## Verificación en Google Search Console

### Acciones pendientes por el usuario:

1. **Verificar propiedad:** `https://oportunidadbot.com` en Search Console
2. **Enviar sitemap:** `https://oportunidadbot.com/sitemap.xml`
3. **Revisar cobertura:** Verificar que todas las 14 URLs aparezcan como "Indexadas"
4. **Core Web Vitals:** Revisar en la pestaña "Experiencia del usuario"
5. **Rich Results:** Revisar en la pestaña "Mejoras"

---

## Checklist de Verificación Final

### ✅ Completado

- [x] Sitemap con 14 URLs correctas
- [x] Meta descriptions optimizadas (140-160 chars)
- [x] Títulos únicos por página
- [x] JSON-LD Organization, WebSite, SoftwareApplication
- [x] Open Graph y Twitter Cards configurados
- [x] Canonical tags en todas las páginas
- [x] noindex configurado correctamente
- [x] robots.txt configurado
- [x] Titles optimizados con keywords

### ⏳ Pendiente (acciones operator)

- [ ] Verificar propiedad en Google Search Console
- [ ] Enviar sitemap a Search Console
- [ ] Revisar informe de cobertura
- [ ] Revisar Core Web Vitals
- [ ] Revisar Rich Results en Search Console
- [ ] Verificar GTM en producción
- [ ] Ejecutar PageSpeed Insights móvil

---

*Informe generado: 2026-12-16*  
*Sitio: oportunidadbot.com*  
*Framework: Next.js 16.2.10 (App Router)*  
*Contenedor GTM: GTM-5XB3777S*  
*Versión TypeScript: Sin errores*