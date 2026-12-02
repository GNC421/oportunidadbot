from __future__ import annotations

from typing import Annotated, Any, Optional

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from fastapi.responses import RedirectResponse
from pydantic import BaseModel
from urllib.parse import urlencode, urlparse

from app import database
from app.config import settings
from app.services import feed_parser
from app.services.stripe_service import StripeIntegrationError, get_stripe_service
from app.services.subscription_service import get_subscription_service
from app.sources import SourceFactory
from app.subscriptions import Plan, get_subscription_catalog

from .auth import (
    LOGIN_STATE_COOKIE_NAME,
    SESSION_COOKIE_NAME,
    TELEGRAM_AUTHORIZATION_URL,
    create_login_state,
    create_session_token,
    exchange_telegram_code,
    read_login_state,
    require_authenticated_user,
    require_pro_web_user,
    verify_telegram_id_token,
)

router = APIRouter(prefix="/api/web", tags=["private-web"])
WebUser = Annotated[dict, Depends(require_pro_web_user)]
AuthenticatedUser = Annotated[dict, Depends(require_authenticated_user)]


class AlertResponse(BaseModel):
    id: int
    title: str
    content: str
    url: str | None
    author: str
    detected_at: str | None
    sent_at: str | None
    source_url: str | None


class FeedResponse(BaseModel):
    id: int
    url: str
    is_active: bool
    created_at: str | None
    last_check: str | None


class CreateFeedRequest(BaseModel):
    url: str


class UpdateFeedStatusRequest(BaseModel):
    is_active: bool


class SubscriptionPlanResponse(BaseModel):
    identifier: str
    name: str
    price: str
    currency: str
    source_limit: int | None
    features: list[str]


class SubscriptionResponse(BaseModel):
    plan: str
    status: str
    current_period_end: str | None
    cancel_at_period_end: bool
    source_limit: int | None
    sources_used: int
    remaining_sources: int | None
    has_stripe_customer: bool
    plans: list[SubscriptionPlanResponse]


class CheckoutRequest(BaseModel):
    plan: str


class CheckoutResponse(BaseModel):
    url: str


class PortalResponse(BaseModel):
    url: str


def _find_user_feed(user_id: int, feed_id: int) -> Optional[dict[str, Any]]:
    for feed in database.get_user_feeds(user_id):
        if feed.get("id") == feed_id:
            return feed
    return None


def _to_feed_response(feed: dict[str, Any]) -> FeedResponse:
    return FeedResponse(
        id=feed["id"],
        url=feed["url"],
        is_active=bool(feed.get("is_active", False)),
        created_at=feed.get("created_at"),
        last_check=feed.get("last_check"),
    )


def _session_cookie_samesite() -> str:
    # Webapp and API run on different origins in production; SameSite=None (requires Secure)
    # is needed so the session cookie is sent on cross-site fetch() calls from the webapp.
    return "none" if settings.WEB_SESSION_COOKIE_SECURE else "lax"


@router.get("/auth/telegram/start")
async def start_telegram_login() -> RedirectResponse:
    from app.web.auth import _require_oidc_config

    client_id, _, redirect_uri, web_app_origin = _require_oidc_config()
    state_cookie, state, nonce, challenge = create_login_state()
    # include origin so Telegram can correctly handle web flows
    params = {
        'client_id': client_id,
        'redirect_uri': redirect_uri,
        'response_type': 'code',
        'scope': 'openid profile',
        'state': state,
        'nonce': nonce,
        'code_challenge': challenge,
        'code_challenge_method': 'S256',
        'origin': web_app_origin,
    }
    authorization_url = f"{TELEGRAM_AUTHORIZATION_URL}?{urlencode(params)}"

    # Try fetching authorization URL server-side to detect a tg:// redirect and convert to t.me web link
    from app.web.auth import get_bot_username
    import httpx

    try:
        async with httpx.AsyncClient(timeout=10.0, follow_redirects=False) as client:
            resp = await client.get(authorization_url)
        loc = resp.headers.get('location') or resp.headers.get('Location')
        if loc and loc.startswith('tg://'):
            # extract start token
            import re

            m = re.search(r'(?:startapp|start)=([^&]+)', loc)
            token = m.group(1) if m else None
            bot = await get_bot_username()
            if bot and token:
                web_link = f"https://t.me/{bot}?start={token}"
                response = RedirectResponse(web_link, status_code=status.HTTP_302_FOUND)
            else:
                response = RedirectResponse(authorization_url, status_code=status.HTTP_302_FOUND)
        else:
            response = RedirectResponse(authorization_url, status_code=status.HTTP_302_FOUND)
    except Exception:
        response = RedirectResponse(authorization_url, status_code=status.HTTP_302_FOUND)

    response.set_cookie(key=LOGIN_STATE_COOKIE_NAME, value=state_cookie, max_age=600, httponly=True, secure=settings.WEB_SESSION_COOKIE_SECURE, samesite="lax", path="/api/web/auth/telegram")
    return response


@router.get("/auth/telegram/callback")
async def telegram_login_callback(code: str, state: str, request: Request) -> RedirectResponse:
    from app.web.auth import _require_oidc_config

    _, _, _, web_app_origin = _require_oidc_config()
    nonce, verifier = read_login_state(request.cookies.get(LOGIN_STATE_COOKIE_NAME), state)
    id_token = await exchange_telegram_code(code, verifier)
    user_id = verify_telegram_id_token(id_token, nonce)
    user = database.get_user_by_telegram_id(user_id)
    if not user or not user.get("is_active", True):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User is not registered")

    response = RedirectResponse(web_app_origin, status_code=status.HTTP_302_FOUND)
    response.set_cookie(
        key=SESSION_COOKIE_NAME,
        value=create_session_token(int(user["id"]), telegram_id=int(user.get("telegram_id")) if user.get("telegram_id") else None),
        max_age=settings.WEB_SESSION_MAX_AGE_SECONDS,
        httponly=True,
        secure=settings.WEB_SESSION_COOKIE_SECURE,
        samesite=_session_cookie_samesite(),
        path="/",
    )
    response.delete_cookie(key=LOGIN_STATE_COOKIE_NAME, path="/api/web/auth/telegram")
    return response


@router.post("/auth/telegram/widget")
async def telegram_widget_login(request: Request) -> Response:
    """Accepts Telegram Login Widget data posted from the client, verifies it and sets session cookie."""
    from app.web.auth import verify_telegram_widget_data

    payload = await request.json()
    telegram_id = verify_telegram_widget_data(payload)
    user = database.get_user_by_telegram_id(telegram_id)
    if not user or not user.get("is_active", True):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User is not registered")

    response = Response(status_code=status.HTTP_200_OK)
    response.set_cookie(
        key=SESSION_COOKIE_NAME,
        value=create_session_token(int(user["id"]), telegram_id=int(user.get("telegram_id")) if user.get("telegram_id") else None),
        max_age=settings.WEB_SESSION_MAX_AGE_SECONDS,
        httponly=True,
        secure=settings.WEB_SESSION_COOKIE_SECURE,
        samesite=_session_cookie_samesite(),
        path="/",
    )
    return response


@router.post("/auth/logout", status_code=status.HTTP_204_NO_CONTENT)
async def logout(response: Response) -> Response:
    response.delete_cookie(key=SESSION_COOKIE_NAME, path="/")
    return response


@router.get("/me")
async def get_current_web_user(user: AuthenticatedUser) -> dict:
    access_context = get_subscription_service().get_access_context(int(user["id"]))
    return {
        "id": user["id"],
        "email": user.get("email"),
        "email_verified": user.get("email_verified", False),
        "username": user.get("username", ""),
        "plan": access_context["plan"],
        "status": access_context["subscription_status"],
        "access": {
            "is_active": access_context["is_active"],
            "can_access_web_app": access_context["can_access_web_app"],
            "can_manage_sources": access_context["can_manage_sources"],
            "cancel_at_period_end": access_context["cancel_at_period_end"],
            "current_period_end": access_context["current_period_end"],
            "enterprise": access_context["enterprise"],
        },
    }


@router.get("/alerts", response_model=list[AlertResponse])
async def list_alerts(user: WebUser, limit: int = 50) -> list[AlertResponse]:
    if not 1 <= limit <= 100:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="limit must be between 1 and 100")

    feeds = {feed["id"]: feed.get("url") for feed in database.get_user_feeds(int(user["id"]))}
    return [
        AlertResponse(
            id=alert["id"],
            title=alert.get("post_title") or "Sin titulo",
            content=alert.get("post_content") or "",
            url=alert.get("post_url"),
            author=alert.get("post_author") or "",
            detected_at=alert.get("detected_at"),
            sent_at=alert.get("sent_at"),
            source_url=feeds.get(alert.get("feed_id")),
        )
        for alert in database.get_user_alerts(int(user["id"]), limit)
    ]


@router.get("/feeds", response_model=list[FeedResponse])
async def list_feeds(user: WebUser) -> list[FeedResponse]:
    return [_to_feed_response(feed) for feed in database.get_user_feeds(int(user["id"]))]


@router.post("/feeds", response_model=FeedResponse, status_code=status.HTTP_201_CREATED)
async def create_feed(payload: CreateFeedRequest, user: WebUser) -> FeedResponse:
    raw_url = payload.url.strip()
    if not raw_url:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="La URL del feed no puede estar vacia")

    normalized_url = raw_url if "://" in raw_url else f"https://{raw_url}"
    parsed = urlparse(normalized_url)
    if not parsed.scheme or not parsed.netloc:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="La URL no tiene un formato valido")

    resolved_url = SourceFactory.resolve_registration_url(normalized_url)
    if resolved_url is None:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="La plataforma aun no esta soportada para registrarla automaticamente")

    user_id = int(user["id"])
    if database.feed_exists(user_id, resolved_url):
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Este feed ya esta registrado en tus fuentes")

    validation = feed_parser.validate_feed_source(resolved_url)
    if not validation.get("valid", False):
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail=validation.get("error") or "No se pudo validar esa fuente")

    if not get_subscription_service().can_add_source(user_id):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Has alcanzado el limite de fuentes de tu plan o tu suscripcion no esta activa")

    feed_id = database.add_feed(user_id=user_id, url=resolved_url)
    if not feed_id:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="No se pudo guardar el feed en este momento")

    feed = _find_user_feed(user_id, feed_id)
    if not feed:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="No se pudo guardar el feed en este momento")
    return _to_feed_response(feed)


@router.patch("/feeds/{feed_id}", response_model=FeedResponse)
async def update_feed_status(feed_id: int, payload: UpdateFeedStatusRequest, user: WebUser) -> FeedResponse:
    user_id = int(user["id"])
    feed = _find_user_feed(user_id, feed_id)
    if not feed:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No se encontro esa fuente en tu cuenta")

    if payload.is_active:
        database.enable_feed(user_id, feed_id)
    else:
        database.disable_feed(user_id, feed_id)

    updated_feed = dict(feed)
    updated_feed["is_active"] = payload.is_active
    return _to_feed_response(updated_feed)


@router.delete("/feeds/{feed_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_feed(feed_id: int, user: WebUser) -> Response:
    user_id = int(user["id"])
    feed = _find_user_feed(user_id, feed_id)
    if not feed:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No se encontro esa fuente en tu cuenta")

    database.delete_feed(user_id, feed_id)
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.get("/subscription", response_model=SubscriptionResponse)
async def get_subscription(user: AuthenticatedUser) -> SubscriptionResponse:
    user_id = int(user["id"])
    service = get_subscription_service()
    subscription = service.get_current_subscription(user_id)
    plan_definition = subscription.plan_definition

    return SubscriptionResponse(
        plan=subscription.plan.value,
        status=subscription.status.value,
        current_period_end=subscription.current_period_end.isoformat() if subscription.current_period_end else None,
        cancel_at_period_end=subscription.cancel_at_period_end,
        source_limit=plan_definition.source_limit,
        sources_used=database.user_feed_count(user_id),
        remaining_sources=service.get_remaining_sources(user_id),
        has_stripe_customer=bool(subscription.stripe_customer_id),
        plans=[
            SubscriptionPlanResponse(
                identifier=plan.identifier,
                name=plan.name,
                price=f"{plan.price:.2f}",
                currency=plan.currency,
                source_limit=plan.source_limit,
                features=list(plan.features),
            )
            for plan in get_subscription_catalog().list_plans()
        ],
    )


@router.post("/subscription/checkout", response_model=CheckoutResponse)
async def create_subscription_checkout(payload: CheckoutRequest, user: AuthenticatedUser) -> CheckoutResponse:
    user_id = int(user["id"])
    try:
        plan = Plan(payload.plan)
    except ValueError:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="El plan seleccionado no es valido")

    subscription = get_subscription_service().get_current_subscription(user_id)
    try:
        session = get_stripe_service().create_checkout_session(
            user_id=user_id,
            plan=plan,
            customer_id=subscription.stripe_customer_id,
        )
    except StripeIntegrationError as exc:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=str(exc))

    return CheckoutResponse(url=session.url)


@router.post("/subscription/portal", response_model=PortalResponse)
async def create_subscription_portal(user: AuthenticatedUser) -> PortalResponse:
    user_id = int(user["id"])
    subscription = get_subscription_service().get_current_subscription(user_id)
    if not subscription.stripe_customer_id:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Todavia no tienes un cliente de Stripe asociado a tu cuenta")

    try:
        session = get_stripe_service().create_customer_portal_session(subscription.stripe_customer_id)
    except StripeIntegrationError as exc:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=str(exc))

    return PortalResponse(url=session.url)