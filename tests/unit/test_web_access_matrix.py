"""Matriz de autorización por estado de cuenta sobre los endpoints de la webapp.

Cubre la apertura controlada: cualquier cuenta autenticada puede usar /me,
/subscription, /subscription/checkout y /subscription/portal, mientras que los
endpoints de negocio (feeds, alerts, enterprise) exigen can_access_web_app
(plan de pago en buen estado o membresía Enterprise activa).
"""

from __future__ import annotations

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from app import database
from app.config import settings
from app.web.enterprise_routes import router as enterprise_router
from app.web.routes import router as web_router


def _client(monkeypatch, fake_supabase) -> TestClient:
    monkeypatch.setattr(database, "supabase", fake_supabase)
    monkeypatch.setattr(settings, "WEB_SESSION_SECRET", "test-web-session-secret")
    monkeypatch.setattr(settings, "WEB_SESSION_COOKIE_SECURE", False)
    monkeypatch.setattr(settings, "WEB_APP_ORIGIN", "https://app.example.test")
    app = FastAPI()
    app.include_router(web_router)
    app.include_router(enterprise_router)
    return TestClient(app)


def _login(client: TestClient, user_id: int) -> None:
    from app.web.auth import create_session_token
    from app.web.routes import SESSION_COOKIE_NAME

    client.cookies.set(SESSION_COOKIE_NAME, create_session_token(user_id))


def _seed_user(fake_supabase, user_id: int = 101, plan: str = "starter", status: str | None = "inactive", **extra) -> None:
    user = {"id": user_id, "username": f"user{user_id}", "is_active": True, "plan": plan}
    if status is not None:
        user["subscription_status"] = status
    user.update(extra)
    fake_supabase.seed("users", [user])


@pytest.mark.parametrize(
    "plan,status,expected_business",
    [
        ("starter", "inactive", 403),
        ("starter", "active", 403),
        ("professional", "active", 200),
        ("professional", "trialing", 200),
        ("professional", "past_due", 200),
        ("professional", "canceled", 403),
        ("professional", "unpaid", 403),
        ("professional", "incomplete_expired", 403),
        ("enterprise", "active", 200),
        ("enterprise", "canceled", 403),
        ("professional", "unknown-status", 403),
        ("professional", None, 403),
    ],
    ids=[
        "starter-inactive",
        "starter-active",
        "professional-active",
        "professional-trialing",
        "professional-past-due",
        "professional-canceled",
        "professional-unpaid",
        "professional-incomplete-expired",
        "enterprise-active",
        "enterprise-canceled",
        "professional-unknown-status-fail-closed",
        "professional-missing-status-fail-closed",
    ],
)
def test_endpoints_follow_access_matrix(monkeypatch, fake_supabase, plan, status, expected_business):
    _seed_user(fake_supabase, plan=plan, status=status)
    client = _client(monkeypatch, fake_supabase)
    _login(client, 101)

    # Endpoints de cuenta: accesibles con cualquier identidad autenticada.
    assert client.get("/api/web/me").status_code == 200
    assert client.get("/api/web/subscription").status_code == 200
    # Endpoints de negocio: solo con acceso web (plan en buen estado).
    assert client.get("/api/web/feeds").status_code == expected_business
    assert client.get("/api/web/alerts").status_code == expected_business
    # Sin membresía Enterprise el árbol siempre queda prohibido.
    assert client.get("/api/web/enterprise/tree").status_code == 403


def test_cancel_at_period_end_keeps_access_while_status_active(monkeypatch, fake_supabase):
    _seed_user(fake_supabase, plan="professional", status="active", cancel_at_period_end=True)
    client = _client(monkeypatch, fake_supabase)
    _login(client, 101)

    assert client.get("/api/web/feeds").status_code == 200
    assert client.get("/api/web/alerts").status_code == 200
    me = client.get("/api/web/me").json()
    assert me["access"]["can_access_web_app"] is True
    assert me["access"]["cancel_at_period_end"] is True


def test_active_enterprise_membership_grants_access_without_plan(monkeypatch, fake_supabase):
    _seed_user(fake_supabase)  # starter + inactive
    client = _client(monkeypatch, fake_supabase)
    database.create_enterprise_organization(101, "Acme", 5)
    _login(client, 101)

    assert client.get("/api/web/feeds").status_code == 200
    assert client.get("/api/web/alerts").status_code == 200
    assert client.get("/api/web/enterprise/tree").status_code == 200
    me = client.get("/api/web/me").json()
    assert me["access"]["can_access_web_app"] is True
    assert me["access"]["enterprise"] == {"role": "OWNER", "status": "active"}


def test_deactivated_membership_denies_business_access(monkeypatch, fake_supabase):
    _seed_user(fake_supabase)  # starter + inactive
    client = _client(monkeypatch, fake_supabase)
    organization = database.create_enterprise_organization(101, "Acme", 5)
    database.update_enterprise_membership(organization["id"], 101, status="deactivated")
    _login(client, 101)

    assert client.get("/api/web/me").status_code == 200
    assert client.get("/api/web/subscription").status_code == 200
    assert client.get("/api/web/feeds").status_code == 403
    assert client.get("/api/web/alerts").status_code == 403
    assert client.get("/api/web/enterprise/tree").status_code == 403
    me = client.get("/api/web/me").json()
    assert me["access"]["can_access_web_app"] is False
    assert me["access"]["enterprise"] == {"role": "OWNER", "status": "deactivated"}


def test_inactive_user_gets_401_everywhere(monkeypatch, fake_supabase):
    _seed_user(fake_supabase, plan="professional", status="active", is_active=False)
    client = _client(monkeypatch, fake_supabase)
    _login(client, 101)

    assert client.get("/api/web/me").status_code == 401
    assert client.get("/api/web/subscription").status_code == 401
    assert client.get("/api/web/feeds").status_code == 401
    assert client.get("/api/web/alerts").status_code == 401
    assert client.get("/api/web/enterprise/tree").status_code == 401


def test_me_returns_additive_access_context_without_sensitive_fields(monkeypatch, fake_supabase):
    _seed_user(fake_supabase, plan="professional", status="active")
    client = _client(monkeypatch, fake_supabase)
    _login(client, 101)

    response = client.get("/api/web/me")

    assert response.status_code == 200
    body = response.json()
    assert body["id"] == 101
    assert body["username"] == "user101"
    assert body["plan"] == "professional"
    assert body["status"] == "active"
    # Nuevos campos para email authentication
    assert body["email"] is None  # Usuario Telegram no tiene email
    assert body["email_verified"] is False
    assert body["access"]["is_active"] is True
    assert body["access"]["can_access_web_app"] is True
    assert body["access"]["can_manage_sources"] is True
    assert body["access"]["enterprise"] is None
    # Campos sensibles no deben exponerse
    assert "telegram_id" not in body
    assert "stripe_customer_id" not in body


def test_me_for_account_without_plan_reports_no_access(monkeypatch, fake_supabase):
    _seed_user(fake_supabase)  # starter + inactive
    client = _client(monkeypatch, fake_supabase)
    _login(client, 101)

    response = client.get("/api/web/me")

    assert response.status_code == 200
    body = response.json()
    assert body["plan"] == "starter"
    assert body["status"] == "inactive"
    assert body["access"]["can_access_web_app"] is False
    assert body["access"]["can_manage_sources"] is False


def test_me_returns_email_and_email_verified_for_bearer_auth_user(monkeypatch, fake_supabase):
    """Los usuarios autenticados por email deben ver su email y estado de verificación."""
    from app.web.auth import resolve_request_user
    from datetime import datetime, timezone

    # Seed a bearer user (email-authenticated)
    _seed_user(fake_supabase, plan="professional", status="active", email="ana@example.test", email_verified=True, auth_user_id="auth-test-id")
    client = _client(monkeypatch, fake_supabase)

    # Mock bearer token verification
    import jwt
    from app.web import auth as auth_mod
    from cryptography.hazmat.primitives.asymmetric import ec

    private_key = ec.generate_private_key(ec.SECP256R1())
    public_key = private_key.public_key()

    # Reset JWK client cache
    monkeypatch.setattr(auth_mod, "_SUPABASE_JWK_CLIENT", None)

    token = jwt.encode(
        {
            "sub": "auth-test-id",
            "email": "ana@example.test",
            "aud": "authenticated",
            "iss": "https://project.supabase.co/auth/v1",
            "exp": int(datetime.now(tz=timezone.utc).timestamp()) + 3600,
            "iat": int(datetime.now(tz=timezone.utc).timestamp()),
        },
        private_key,
        algorithm="ES256",
        headers={"kid": "test-kid"},
    )

    # Mock the JWK client to return our public key
    class _FakeJWKClient:
        def get_signing_key_from_jwt(self, _token):
            return type("obj", (object,), {"key": public_key})

        def get_jwk_set(self, refresh=False):
            return type("obj", (object,), {})

    monkeypatch.setattr(auth_mod, "_SUPABASE_JWK_CLIENT", None)
    monkeypatch.setattr(auth_mod.jwt, "PyJWKClient", lambda url, **kwargs: _FakeJWKClient())
    monkeypatch.setattr(settings, "SUPABASE_URL", "https://project.supabase.co")

    response = client.get("/api/web/me", headers={"Authorization": f"Bearer {token}"})

    assert response.status_code == 200
    body = response.json()
    assert body["email"] == "ana@example.test"
    assert body["email_verified"] is True
