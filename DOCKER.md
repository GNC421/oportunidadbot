# Docker Development Setup

## Requisitos Previos

1. **Docker Desktop** instalado y corriendo
2. **Proyecto Supabase real** (crear en https://supabase.com/dashboard)
3. **Cuenta Stripe test** (para checkout/portal)

## Configuración Inicial

```bash
# 1. Copiar template de entorno
cp .env.example .env

# 2. Editar .env con TUS valores reales:
#    - SUPABASE_URL, SUPABASE_KEY, SUPABASE_PUBLISHABLE_KEY, SUPABASE_JWKS_URL
#    - STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, STRIPE_*_PRICE_ID
#    - BOT_TOKEN (si usas bot Telegram)
#    - WEB_SESSION_SECRET (genera uno: openssl rand -hex 32)
#    - TELEGRAM_LOGIN_* (opcional, para login web via Telegram)
```

## Levantar Servicios

```bash
# Construir y levantar (primera vez o tras cambios en Dockerfile)
docker compose up -d --build

# Solo levantar (si ya construidos)
docker compose up -d

# Ver logs
docker compose logs -f backend
docker compose logs -f frontend

# Parar
docker compose down

# Parar y limpiar volúmenes
docker compose down -v
```

## URLs de Acceso

| Servicio | URL |
|----------|-----|
| **Backend API** | http://localhost:8000 |
| **API Docs (Swagger)** | http://localhost:8000/docs |
| **Frontend (Next.js)** | http://localhost:3000 |
| **Healthcheck** | http://localhost:8000/health |

## Estructura de Contenedores

```
┌─────────────────────────────────────────────┐
│            oportunidadbot-network           │
├──────────────────┬──────────────────────────┤
│     backend      │        frontend          │
│   (FastAPI)      │      (Next.js dev)       │
│   Puerto 8000    │      Puerto 3000         │
└──────────────────┴──────────────────────────┘
```

## Variables Críticas

| Variable | Descripción | Requerida |
|----------|-------------|-----------|
| `SUPABASE_URL` | URL del proyecto Supabase | ✅ Sí |
| `SUPABASE_KEY` | Service Role Key (secret) | ✅ Sí |
| `SUPABASE_PUBLISHABLE_KEY` | Anon Key (público) | ✅ Sí |
| `SUPABASE_JWKS_URL` | Para validar JWTs Bearer | ✅ Sí |
| `STRIPE_SECRET_KEY` | Stripe secret key (test) | ✅ Para checkout |
| `STRIPE_WEBHOOK_SECRET` | Para validar webhooks | ✅ Para webhooks |
| `WEB_SESSION_SECRET` | HMAC secret para cookies | ✅ Sí |
| `BOT_TOKEN` | Token del bot Telegram | Para bot/polling |

## Desarrollo con Hot Reload

- **Backend**: Código en `./app` montado como volumen → reinicio automático con `--reload`
- **Frontend**: Código en `./webapp/src` montado → hot reload nativo de Next.js

## Testing

```bash
# Tests unitarios (dentro del contenedor backend)
docker compose exec backend python -m pytest tests/unit/ -x -q

# Tests específicos
docker compose exec backend python -m pytest tests/unit/test_web_auth.py -v
```

## Troubleshooting

### Backend no conecta a Supabase
```
Error: [Errno -2] Name or service not known
```
→ Verifica que `SUPABASE_URL` en `.env` apunte a un proyecto real (ej: `https://abcdefgh.supabase.co`)

### Frontend no carga variables
```bash
# Reiniciar frontend tras cambiar .env
docker compose restart frontend
```

### Puerto ocupado
```bash
# Cambiar puertos en docker-compose.yml
ports:
  - "8001:8000"  # Backend en 8001
  - "3001:3000"  # Frontend en 3001
```

### Limpiar todo
```bash
docker compose down -v
docker system prune -f
```

## Stripe Webhooks Local

Para probar webhooks Stripe localmente:

```bash
# 1. Instalar Stripe CLI
# 2. Login
stripe login

# 3. Forward webhooks al backend local
stripe listen --forward-to localhost:8000/stripe/webhook

# 4. Copiar el webhook_secret que genera y ponerlo en .env
STRIPE_WEBHOOK_SECRET="whsec_..."
```

## Migraciones Supabase

Las migraciones están en `supabase/migrations/`. Aplicarlas:

```bash
# Opción A: Supabase Dashboard → SQL Editor → ejecutar cada archivo
# Opción B: Supabase CLI (requiere login)
supabase db push
```