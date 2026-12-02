import asyncio
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from loguru import logger
from telegram import Update
from telegram.ext import Application
import os

from .config import settings
from .bot import create_application
from .database import init_db
from .jobs.scheduler import start_scheduler, stop_scheduler
from .services.stripe_service import StripeIntegrationError, get_stripe_service
from .subscriptions.entities import Plan
from fastapi import Depends
from fastapi.security import APIKeyHeader
from fastapi.middleware.cors import CORSMiddleware
from app.services.ai_classifier import classifier

# Variable global para mantener la aplicación del bot
bot_app: Application = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Lifespan de FastAPI: se ejecuta al iniciar y al cerrar la aplicación.
    Inicializa el bot, configura webhook o polling, y programa tareas.
    """
    global bot_app
    logger.info("🚀 Iniciando OportunidadBot...")
    logger.debug("FastAPI lifespan startup entered")

    # 1. Crear la aplicación del bot
    bot_app = create_application()
    logger.debug("Telegram application created in lifespan")

    # 2. Verificar conexión con Supabase
    if not init_db():
        raise RuntimeError("No se pudo conectar a Supabase")
    logger.info("📦 Conexión a Supabase lista")

    # 3. Configurar modo de operación (webhook o polling)
    if settings.USE_WEBHOOK:
        # Modo webhook (producción)
        if not settings.WEBHOOK_URL:
            raise ValueError("WEBHOOK_URL es requerido cuando USE_WEBHOOK=True")
        # Iniciar la aplicación (necesario para el webhook)
        await bot_app.initialize()
        await bot_app.start()
        logger.debug("Telegram application initialized in webhook mode")
        # Configurar webhook en Telegram
        webhook_url = f"{settings.WEBHOOK_URL}/webhook"
        await bot_app.bot.set_webhook(
            url=webhook_url,
            secret_token=settings.WEBHOOK_SECRET,  # opcional, para validar
        )
        logger.info(f"🔗 Webhook configurado en {webhook_url}")
    else:
        # Modo polling (desarrollo)
        # Iniciar la aplicación y el polling como tarea en segundo plano
        await bot_app.initialize()
        await bot_app.start()
        logger.debug("Telegram application initialized in polling mode")
        # Ensure any webhook is removed so polling won't conflict with an existing webhook
        try:
            await bot_app.bot.delete_webhook()
            logger.debug("Deleted existing Telegram webhook to enable polling")
        except Exception:
            logger.debug("No webhook to delete or failed to delete webhook (continuing)")
        # Iniciar polling en una tarea asíncrona para no bloquear el servidor
        asyncio.create_task(bot_app.updater.start_polling())
        logger.info("📡 Polling iniciado en segundo plano")

    # 4. Programar tareas periódicas (ejemplo)
    # La JobQueue se inicia automáticamente con bot_app.start()
    # Podemos añadir un trabajo de ejemplo:
    # async def ejemplo_job(context):
    #     logger.info("Tarea programada ejecutada")
    # bot_app.job_queue.run_repeating(ejemplo_job, interval=60, first=10)

    # 4. Iniciar scheduler si está disponible
    start_scheduler()
    logger.debug("Scheduler start requested from lifespan")

    logger.info("✅ Bot listo y funcionando")
    yield  # Aquí se ejecuta la aplicación FastAPI

    # Limpieza al apagar
    logger.info("🛑 Apagando OportunidadBot...")
    logger.debug("FastAPI lifespan shutdown entered")
    if bot_app:
        if settings.USE_WEBHOOK:
            await bot_app.bot.delete_webhook()
        await bot_app.stop()
        await bot_app.shutdown()

    stop_scheduler()
    logger.debug("Scheduler stop requested from lifespan")
    logger.info("👋 Bot detenido correctamente")

# Crear la aplicación FastAPI con el lifespan
app = FastAPI(
    title="OportunidadBot",
    description="Bot de Telegram para oportunidades",
    version="1.0.0",
    lifespan=lifespan,
)

if settings.WEB_APP_ORIGIN:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[settings.WEB_APP_ORIGIN],
        allow_credentials=True,
        allow_methods=["GET", "POST", "PATCH", "DELETE"],
        allow_headers=["Content-Type", "Authorization"],
    )

# Debug dashboard routes (optional, powered by app/debug)
try:
    from app.debug.routes import router as debug_router  # type: ignore
    app.include_router(debug_router)
except Exception:
    # If tracing package is not available or fails to initialize, skip silently
    logger.debug("Debug router not available")

from app.web.routes import router as web_router
from app.web.enterprise_routes import router as enterprise_router

app.include_router(web_router)
app.include_router(enterprise_router)

# --- Endpoints ---

@app.get("/health")
async def health_check():
    """Endpoint para healthchecks (Railway, etc.)"""
    logger.debug("health_check endpoint called")
    return {"status": "healthy"}

@app.post("/webhook")
async def webhook_endpoint(request: Request) -> JSONResponse:
    """
    Endpoint que recibe las actualizaciones de Telegram (webhook).
    Verifica el secret_token y procesa la actualización.
    """
    global bot_app
    logger.debug("webhook_endpoint called")

    # Validar secret_token si está configurado
    if settings.WEBHOOK_SECRET:
        token = request.headers.get("X-Telegram-Bot-Api-Secret-Token")
        if token != settings.WEBHOOK_SECRET:
            logger.warning("Secret token inválido")
            raise HTTPException(status_code=403, detail="Invalid secret token")

    try:
        # Obtener el cuerpo de la solicitud
        data = await request.json()
        logger.debug("Webhook payload received", keys=list(data.keys()) if isinstance(data, dict) else [])
        # Crear el objeto Update
        update = Update.de_json(data, bot_app.bot)
        # Procesar la actualización
        await bot_app.process_update(update)
        logger.debug("Webhook update processed successfully")
        return JSONResponse(content={"ok": True})
    except Exception as e:
        logger.error(f"Error procesando webhook: {e}")
        raise HTTPException(status_code=500, detail="Error interno")


class StripeCheckoutRequest(BaseModel):
    user_id: int
    plan: Plan
    customer_id: str | None = None


class StripePortalRequest(BaseModel):
    customer_id: str


@app.post("/stripe/checkout-session")
async def create_checkout_session(payload: StripeCheckoutRequest) -> JSONResponse:
    """Crea una sesión de Checkout de Stripe para suscripción."""
    try:
        result = get_stripe_service().create_checkout_session(
            user_id=payload.user_id,
            plan=payload.plan,
            customer_id=payload.customer_id,
        )
        return JSONResponse(content={"id": result.id, "url": result.url})
    except StripeIntegrationError as exc:
        raise HTTPException(status_code=500, detail=str(exc))
    except Exception as exc:
        logger.exception("Error creando checkout session", user_id=payload.user_id, plan=payload.plan.value)
        raise HTTPException(status_code=500, detail="No se pudo crear la sesión de checkout")


@app.post("/stripe/customer-portal")
async def create_customer_portal_session(payload: StripePortalRequest) -> JSONResponse:
    """Crea una sesión de Stripe Customer Portal para autogestión del cliente."""
    try:
        result = get_stripe_service().create_customer_portal_session(customer_id=payload.customer_id)
        return JSONResponse(content={"id": result.id, "url": result.url})
    except StripeIntegrationError as exc:
        raise HTTPException(status_code=500, detail=str(exc))
    except Exception:
        logger.exception("Error creando customer portal session", customer_id=payload.customer_id)
        raise HTTPException(status_code=500, detail="No se pudo crear la sesión de customer portal")


@app.get("/stripe/customers/{customer_id}")
async def get_stripe_customer(request: Request, customer_id: str) -> JSONResponse:
    """Consulta un customer en Stripe. Requiere autenticación y verifica propiedad del recurso."""
    from app.web.auth import resolve_request_user

    # Requerir autenticación
    try:
        user = resolve_request_user(request)
    except HTTPException:
        raise HTTPException(status_code=401, detail="Authentication required")

    # Verificar que el customer pertenece al usuario autenticado
    stripe_service = get_stripe_service()
    try:
        customer = stripe_service.get_customer(customer_id)
        # Verificar que el customer_id coincide con el del usuario
        user_stripe_customer = database.get_user_by_stripe_customer_id(customer_id)
        if not user_stripe_customer:
            logger.warning("Customer queried not owned by authenticated user", user_id=user["id"], customer_id=customer_id)
            raise HTTPException(status_code=404, detail="Customer not found")
        if str(user_stripe_customer.get("id")) != str(user.get("id")):
            raise HTTPException(status_code=403, detail="Access denied")
        return JSONResponse(content={"customer": dict(customer)})
    except StripeIntegrationError as exc:
        raise HTTPException(status_code=500, detail=str(exc))
    except HTTPException:
        raise
    except Exception:
        logger.exception("Error consultando customer", customer_id=customer_id)
        raise HTTPException(status_code=500, detail="No se pudo consultar el customer")


@app.get("/stripe/subscriptions/{subscription_id}")
async def get_stripe_subscription(request: Request, subscription_id: str) -> JSONResponse:
    """Consulta una suscripción en Stripe. Requiere autenticación y verifica propiedad del recurso."""
    from app.web.auth import resolve_request_user

    # Requerir autenticación
    try:
        user = resolve_request_user(request)
    except HTTPException:
        raise HTTPException(status_code=401, detail="Authentication required")

    stripe_service = get_stripe_service()
    try:
        subscription = stripe_service.get_subscription(subscription_id)
        # Verificar que la suscripción pertenece al usuario autenticado
        subscription_dict = dict(subscription)
        customer_id = subscription_dict.get("customer")
        if customer_id:
            user_stripe_customer = database.get_user_by_stripe_customer_id(customer_id)
            if not user_stripe_customer:
                logger.warning("Subscription queried not owned by authenticated user", user_id=user["id"], subscription_id=subscription_id)
                raise HTTPException(status_code=404, detail="Subscription not found")
            if str(user_stripe_customer.get("id")) != str(user.get("id")):
                raise HTTPException(status_code=403, detail="Access denied")
        return JSONResponse(content={"subscription": subscription_dict})
    except StripeIntegrationError as exc:
        raise HTTPException(status_code=500, detail=str(exc))
    except HTTPException:
        raise
    except Exception:
        logger.exception("Error consultando suscripción", subscription_id=subscription_id)
        raise HTTPException(status_code=500, detail="No se pudo consultar la suscripción")


@app.post("/stripe/webhook")
async def stripe_webhook_endpoint(request: Request) -> JSONResponse:
    """Webhook de Stripe para sincronizar suscripciones en Supabase."""
    signature = request.headers.get("Stripe-Signature")
    if not signature:
        raise HTTPException(status_code=400, detail="Missing Stripe-Signature header")

    payload = await request.body()

    # Firma/payload inválido -> 400 (no reintentable).
    try:
        stripe_service = get_stripe_service()
        event = stripe_service.construct_webhook_event(payload=payload, signature=signature)
    except StripeIntegrationError as exc:
        raise HTTPException(status_code=500, detail=str(exc))
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid payload")
    except Exception:
        logger.warning("Firma de webhook Stripe inválida")
        raise HTTPException(status_code=400, detail="Invalid Stripe signature")

    # Fallo transitorio de procesamiento -> 500 para que Stripe reintente.
    try:
        processed = stripe_service.process_webhook_event(event)
    except Exception:
        logger.exception("Error procesando webhook de Stripe")
        raise HTTPException(status_code=500, detail="No se pudo procesar el evento")

    if not processed:
        raise HTTPException(status_code=500, detail="No se pudo procesar el evento")
    return JSONResponse(content={"ok": True})


# --- Admin endpoints ---
api_key_header = APIKeyHeader(name="x-admin-key", auto_error=False)

def _require_admin(key: str | None = Depends(api_key_header)) -> None:
    if not settings.ADMIN_API_KEY:
        raise HTTPException(status_code=403, detail="Admin endpoints disabled")
    if key != settings.ADMIN_API_KEY:
        raise HTTPException(status_code=403, detail="Forbidden")


@app.post("/admin/clear-ai-cache", dependencies=[Depends(_require_admin)])
def clear_ai_cache():
    """Endpoint administrativo para vaciar la caché del clasificador IA."""
    try:
        cleared = classifier.clear_cache()
        return JSONResponse(content={"cleared": cleared})
    except Exception:
        logger.exception("Error clearing AI classifier cache")
        raise HTTPException(status_code=500, detail="Error clearing cache")


class CreateEnterpriseOrganizationRequest(BaseModel):
    owner_user_id: int
    name: str
    seats_purchased: int = 1


@app.post("/admin/enterprise/organizations", dependencies=[Depends(_require_admin)])
def create_enterprise_organization(payload: CreateEnterpriseOrganizationRequest):
    """Provisiona una organización Enterprise (asientos gestionados manualmente hasta integrar Stripe seats)."""
    from app import database

    owner = database.get_user(payload.owner_user_id)
    if not owner:
        raise HTTPException(status_code=404, detail="El usuario propietario no existe")

    organization = database.create_enterprise_organization(
        owner_user_id=payload.owner_user_id,
        name=payload.name,
        seats_purchased=payload.seats_purchased,
    )
    if not organization:
        raise HTTPException(status_code=409, detail="No se pudo crear la organización (¿ya existe una para este propietario?)")
    return organization

# Opcional: endpoint para pruebas
@app.get("/ping")
async def ping():
    logger.debug("ping endpoint called")
    return {"ping": "pong"}

# Punto de entrada para ejecutar con uvicorn directamente
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=not settings.USE_WEBHOOK,  # recarga solo en desarrollo
    )