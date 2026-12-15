sitemap-dynamic - sitemap.ts now includes 5 dynamic /blog/[slug] routes + 9 static routes
blog-metadata-own - /blog/page.tsx has export const metadata with title/description evergreen
json-ld-validated - Organization, WebSite, SoftwareApplication JSON-LD in layout.tsx
robots-txt - points to sitemap.xml, allows /, blocks /admin, /api, /health
rgpd-checkbox - ContactForm.tsx has unchecked checkbox with consent text and privacy link
footer-legal - All pages now have footer links to aviso-legal, privacidad, terminos

Key files modified (5 files, 31 insertions, 52 deletions):
- src/app/sitemap.ts
- src/app/blog/page.tsx
- src/app/contacto/page.tsx
- src/app/contacto/ContactForm.tsx
- src/app/software-captacion-inmobiliaria/page.tsx