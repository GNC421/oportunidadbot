from __future__ import annotations

import time
from types import SimpleNamespace
from typing import Any

import httpx
import jwt
import pytest
from cryptography.hazmat.primitives.asymmetric import ec, rsa
from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient

from app import database
from app.config import settings
from app.web import auth as auth_mod
from app.web.routes import router

SUPABASE_TEST_URL = "https://project.supabase.co"
SUPABASE_TEST_ISSUER = f"{SUPABASE_TEST_URL}/auth/v1"
AUTH_USER_ID = "00000000-0000-0000-0000-0000000000aa"


def _ec_key_pair() -> tuple[Any, Any]:
    private_key = ec.generate_private_key(ec.SECP256R1())
    return private_key, private_key.public_key()


def _claims(**overrides: Any) -> dict[str, Any]:
    now = int(time.time())
    claims: dict[str, Any] = {
        "sub": AUTH_USER_ID,
        "email": "ana@example.test",
        "aud": "authenticated",
        "iss": SUPABASE_TEST_ISSUER,
        "exp": now + 3600,
        "iat": now,
    }
    claims.update(overrides)
    return claims


def _request(headers: dict[str, str] | None = None, cookies: dict[str, str] | None = None, method: str = "GET") -> Any:
    return SimpleNamespace(headers=headers or {}, cookies=cookies or {}, method=method)


def _bearer_request(token: str, method: str = "GET", extra_headers: dict[str, str] | None = None) -> Any:
    headers = {"Authorization": f"Bearer {token}"}
    if extra_headers:
        headers.update(extra_headers)
    return _request(headers=headers, method=method)


def _install_fake_jwk_client(
    monkeypatch,
    key: Any = None,
    signing_error: Exception | None = None,
    refresh_error: Exception | None = None,
) -> dict[str, Any]:
    """Sustituye PyJWKClient por un fake y resetea el singleton cacheado del módulo."""
    state: dict[str, Any] = {"init_calls": 0, "signing_key_calls": 0, "refresh_calls": 0, "url": None, "kwargs": None}

    class _FakeJWKClient:
        def __init__(self, url: str, **kwargs: Any) -> None:
            state["init_calls"] += 1
            state["url"] = url
            state["kwargs"] = kwargs

        def get_signing_key_from_jwt(self, _token: str) -> Any:
            state["signing_key_calls"] += 1
            if signing_error is not None:
                raise signing_error
            return SimpleNamespace(key=key)

        def get_jwk_set(self, refresh: bool = False) -> Any:
            state["refresh_calls"] += 1
            if refresh_error is not None:
                raise refresh_error
            return SimpleNamespace()

    monkeypatch.setattr(auth_mod, "_SUPABASE_JWK_CLIENT", None)
    monkeypatch.setattr(auth_mod.jwt, "PyJWKClient", _FakeJWKClient)
    return state


def _install_fake_admin_api(
    monkeypatch,
    payload: Any = None,
    status_code: int = 200,
    error: Exception | None = None,
    json_error: bool = False,
) -> list[dict[str, Any]]:
    calls: list[dict[str, Any]] = []

    class _FakeResponse:
        def __init__(self) -> None:
            self.is_error = status_code >= 400
            self.status_code = status_code

        def json(self) -> Any:
            if json_error:
                raise ValueError("not json")
            return payload

    class _FakeClient:
        def __init__(self, timeout: float | None = None) -> None:
            self.timeout = timeout

        def __enter__(self) -> Any:
            return self

        def __exit__(self, *_args: Any) -> bool:
            return False

        def get(self, url: str, headers: dict[str, str] | None = None) -> Any:
            calls.append({"url": url, "headers": headers})
            if error is not None:
                raise error
            return _FakeResponse()

    monkeypatch.setattr(auth_mod.httpx, "Client", _FakeClient)
    return calls


def _configure(monkeypatch, fake_supabase) -> None:
    monkeypatch.setattr(database, "supabase", fake_supabase)
    monkeypatch.setattr(settings, "SUPABASE_URL", SUPABASE_TEST_URL)
    monkeypatch.setattr(settings, "SUPABASE_KEY", "service-role-key")
    monkeypatch.setattr(settings, "SUPABASE_JWKS_URL", None)
    monkeypatch.setattr(settings, "WEB_SESSION_SECRET", "test-web-session-secret")
    monkeypatch.setattr(settings, "WEB_APP_ORIGIN", "https://app.example.test")


def _seed_bearer_user(fake_supabase, **overrides: Any) -> dict[str, Any]:
    user: dict[str, Any] = {
        "id": 10**12 + 1,
        "auth_user_id": AUTH_USER_ID,
        "email": "ana@example.test",
        "username": None,
        "is_active": True,
        "plan": "professional",
    }
    user.update(overrides)
    fake_supabase.seed("users", [user])
    return user


# ---------------------------------------------------------------------------
# Validación del JWT de Supabase
# ---------------------------------------------------------------------------


def test_bearer_valid_es256_resolves_existing_user(monkeypatch, fake_supabase):
    _configure(monkeypatch, fake_supabase)
    seeded = _seed_bearer_user(fake_supabase)
    private_key, public_key = _ec_key_pair()
    state = _install_fake_jwk_client(monkeypatch, key=public_key)
    token = jwt.encode(_claims(), private_key, algorithm="ES256", headers={"kid": "kid-1"})

    user = auth_mod.resolve_request_user(_bearer_request(token))

    assert user["id"] == seeded["id"]
    assert user["auth_user_id"] == AUTH_USER_ID
    # El JWKS se deriva de SUPABASE_URL y el cliente se cachea a nivel de módulo.
    assert state["url"] == f"{SUPABASE_TEST_URL}/auth/v1/.well-known/jwks.json"
    assert state["kwargs"]["lifespan"] == auth_mod.SUPABASE_JWKS_CACHE_TTL_SECONDS

    second = auth_mod.resolve_request_user(_bearer_request(token))
    assert second["id"] == seeded["id"]
    assert state["init_calls"] == 1


def test_bearer_uses_explicit_jwks_url_when_configured(monkeypatch, fake_supabase):
    _configure(monkeypatch, fake_supabase)
    monkeypatch.setattr(settings, "SUPABASE_JWKS_URL", "https://custom.jwks.test/keys.json")
    _seed_bearer_user(fake_supabase)
    private_key, public_key = _ec_key_pair()
    state = _install_fake_jwk_client(monkeypatch, key=public_key)
    token = jwt.encode(_claims(), private_key, algorithm="ES256")

    user = auth_mod.resolve_request_user(_bearer_request(token))

    assert user["auth_user_id"] == AUTH_USER_ID
    assert state["url"] == "https://custom.jwks.test/keys.json"


def test_bearer_rejects_hs256_token(monkeypatch, fake_supabase):
    _configure(monkeypatch, fake_supabase)
    _seed_bearer_user(fake_supabase)
    _private_key, public_key = _ec_key_pair()
    _install_fake_jwk_client(monkeypatch, key=public_key)
    token = jwt.encode(_claims(), "symmetric-secret", algorithm="HS256")

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(_bearer_request(token))
    assert exc.value.status_code == 401


def test_bearer_rejects_rs256_token(monkeypatch, fake_supabase):
    _configure(monkeypatch, fake_supabase)
    _seed_bearer_user(fake_supabase)
    rsa_private = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    _install_fake_jwk_client(monkeypatch, key=rsa_private.public_key())
    token = jwt.encode(_claims(), rsa_private, algorithm="RS256")

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(_bearer_request(token))
    assert exc.value.status_code == 401


def test_bearer_unknown_kid_triggers_single_refresh_then_401(monkeypatch, fake_supabase):
    _configure(monkeypatch, fake_supabase)
    state = _install_fake_jwk_client(
        monkeypatch,
        signing_error=jwt.PyJWKClientError("Unable to find a signing key that matches"),
    )
    private_key, _ = _ec_key_pair()
    token = jwt.encode(_claims(), private_key, algorithm="ES256", headers={"kid": "unknown-kid"})

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(_bearer_request(token))
    assert exc.value.status_code == 401
    assert state["refresh_calls"] == 1
    assert state["signing_key_calls"] == 2


def test_bearer_jwks_refresh_failure_is_fail_closed(monkeypatch, fake_supabase):
    _configure(monkeypatch, fake_supabase)
    _install_fake_jwk_client(
        monkeypatch,
        signing_error=jwt.PyJWKClientError("Unable to find a signing key that matches"),
        refresh_error=jwt.PyJWKClientConnectionError("jwks down"),
    )
    private_key, _ = _ec_key_pair()
    token = jwt.encode(_claims(), private_key, algorithm="ES256")

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(_bearer_request(token))
    assert exc.value.status_code == 401


@pytest.mark.parametrize(
    "override",
    [
        {"exp": int(time.time()) - 3600, "iat": int(time.time()) - 7200},
        {"aud": "service_role"},
        {"iss": "https://attacker.supabase.co/auth/v1"},
    ],
    ids=["expired", "wrong-audience", "wrong-issuer"],
)
def test_bearer_rejects_invalid_claims(monkeypatch, fake_supabase, override):
    _configure(monkeypatch, fake_supabase)
    _seed_bearer_user(fake_supabase)
    private_key, public_key = _ec_key_pair()
    _install_fake_jwk_client(monkeypatch, key=public_key)
    token = jwt.encode(_claims(**override), private_key, algorithm="ES256")

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(_bearer_request(token))
    assert exc.value.status_code == 401


def test_bearer_rejects_non_string_sub(monkeypatch, fake_supabase):
    _configure(monkeypatch, fake_supabase)
    _seed_bearer_user(fake_supabase)
    private_key, public_key = _ec_key_pair()
    _install_fake_jwk_client(monkeypatch, key=public_key)
    token = jwt.encode(_claims(sub=123), private_key, algorithm="ES256")

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(_bearer_request(token))
    assert exc.value.status_code == 401


@pytest.mark.parametrize(
    "authorization",
    ["Basic dXNlcjpwYXNz", "Bearer", "Bearer   ", "bearer"],
    ids=["basic-scheme", "missing-token", "blank-token", "lowercase-without-token"],
)
def test_bearer_rejects_malformed_authorization_header(monkeypatch, fake_supabase, authorization):
    _configure(monkeypatch, fake_supabase)

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(_request(headers={"Authorization": authorization}))
    assert exc.value.status_code == 401


def test_bearer_without_supabase_config_returns_503(monkeypatch, fake_supabase):
    _configure(monkeypatch, fake_supabase)
    monkeypatch.setattr(settings, "SUPABASE_URL", None)
    private_key, _ = _ec_key_pair()
    token = jwt.encode(_claims(), private_key, algorithm="ES256")

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(_bearer_request(token))
    assert exc.value.status_code == 503


def test_bearer_invalid_with_valid_cookie_does_not_fall_back(monkeypatch, fake_supabase):
    _configure(monkeypatch, fake_supabase)
    fake_supabase.seed("users", [{"id": 55, "username": "cookie-user", "is_active": True, "plan": "professional"}])
    _private_key, public_key = _ec_key_pair()
    _install_fake_jwk_client(monkeypatch, key=public_key)
    bad_token = jwt.encode(_claims(), "symmetric-secret", algorithm="HS256")
    cookie = auth_mod.create_session_token(55)
    request = _request(
        headers={"Authorization": f"Bearer {bad_token}"},
        cookies={auth_mod.SESSION_COOKIE_NAME: cookie},
    )

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(request)
    assert exc.value.status_code == 401


def test_cookie_without_authorization_header_still_works(monkeypatch, fake_supabase):
    _configure(monkeypatch, fake_supabase)
    fake_supabase.seed("users", [{"id": 55, "username": "cookie-user", "is_active": True, "plan": "professional"}])
    cookie = auth_mod.create_session_token(55)

    user = auth_mod.resolve_request_user(_request(cookies={auth_mod.SESSION_COOKIE_NAME: cookie}))

    assert user["id"] == 55


def test_bearer_inactive_user_rejected(monkeypatch, fake_supabase):
    _configure(monkeypatch, fake_supabase)
    _seed_bearer_user(fake_supabase, is_active=False)
    private_key, public_key = _ec_key_pair()
    _install_fake_jwk_client(monkeypatch, key=public_key)
    token = jwt.encode(_claims(), private_key, algorithm="ES256")

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(_bearer_request(token))
    assert exc.value.status_code == 401


# ---------------------------------------------------------------------------
# Provisioning perezoso vía Admin API
# ---------------------------------------------------------------------------


def test_bearer_provisions_user_when_email_confirmed(monkeypatch, empty_fake_supabase):
    _configure(monkeypatch, empty_fake_supabase)
    private_key, public_key = _ec_key_pair()
    _install_fake_jwk_client(monkeypatch, key=public_key)
    admin_calls = _install_fake_admin_api(
        monkeypatch,
        payload={"email": "ana@example.test", "email_confirmed_at": "2026-01-01T00:00:00Z"},
    )
    token = jwt.encode(_claims(), private_key, algorithm="ES256")

    user = auth_mod.resolve_request_user(_bearer_request(token))

    assert user["auth_user_id"] == AUTH_USER_ID
    assert user["email"] == "ana@example.test"
    assert user["plan"] == "starter"
    assert user["subscription_status"] == "inactive"
    assert user["is_active"] is True
    assert len(empty_fake_supabase.users) == 1
    assert admin_calls[0]["url"] == f"{SUPABASE_TEST_URL}/auth/v1/admin/users/{AUTH_USER_ID}"
    assert admin_calls[0]["headers"] == {
        "apikey": "service-role-key",
        "Authorization": "Bearer service-role-key",
    }


def test_bearer_second_login_returns_same_row_without_admin_call(monkeypatch, empty_fake_supabase):
    _configure(monkeypatch, empty_fake_supabase)
    private_key, public_key = _ec_key_pair()
    _install_fake_jwk_client(monkeypatch, key=public_key)
    admin_calls = _install_fake_admin_api(
        monkeypatch,
        payload={"email": "ana@example.test", "email_confirmed_at": "2026-01-01T00:00:00Z"},
    )
    token = jwt.encode(_claims(), private_key, algorithm="ES256")

    first = auth_mod.resolve_request_user(_bearer_request(token))
    second = auth_mod.resolve_request_user(_bearer_request(token))

    assert second["id"] == first["id"]
    assert len(empty_fake_supabase.users) == 1
    assert len(admin_calls) == 1


def test_bearer_provisioning_falls_back_to_admin_email(monkeypatch, empty_fake_supabase):
    _configure(monkeypatch, empty_fake_supabase)
    private_key, public_key = _ec_key_pair()
    _install_fake_jwk_client(monkeypatch, key=public_key)
    _install_fake_admin_api(
        monkeypatch,
        payload={"email": "admin@example.test", "email_confirmed_at": "2026-01-01T00:00:00Z"},
    )
    claims = _claims()
    del claims["email"]
    token = jwt.encode(claims, private_key, algorithm="ES256")

    user = auth_mod.resolve_request_user(_bearer_request(token))

    assert user["email"] == "admin@example.test"
    assert len(empty_fake_supabase.users) == 1


def test_bearer_unconfirmed_email_returns_403(monkeypatch, empty_fake_supabase):
    _configure(monkeypatch, empty_fake_supabase)
    private_key, public_key = _ec_key_pair()
    _install_fake_jwk_client(monkeypatch, key=public_key)
    _install_fake_admin_api(monkeypatch, payload={"email": "ana@example.test", "email_confirmed_at": None})
    token = jwt.encode(_claims(), private_key, algorithm="ES256")

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(_bearer_request(token))
    assert exc.value.status_code == 403
    assert len(empty_fake_supabase.users) == 0


@pytest.mark.parametrize(
    "admin_kwargs",
    [
        {"error": httpx.ConnectError("connection down")},
        {"status_code": 500, "payload": {}},
        {"json_error": True},
        {"payload": ["not", "a", "dict"]},
    ],
    ids=["connection-error", "http-500", "invalid-json", "unexpected-payload"],
)
def test_bearer_admin_api_failure_returns_503(monkeypatch, empty_fake_supabase, admin_kwargs):
    _configure(monkeypatch, empty_fake_supabase)
    private_key, public_key = _ec_key_pair()
    _install_fake_jwk_client(monkeypatch, key=public_key)
    _install_fake_admin_api(monkeypatch, **admin_kwargs)
    token = jwt.encode(_claims(), private_key, algorithm="ES256")

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(_bearer_request(token))
    assert exc.value.status_code == 503
    assert len(empty_fake_supabase.users) == 0


def test_bearer_provisioning_conflict_returns_401(monkeypatch, empty_fake_supabase):
    """Mismo email con otro auth_user_id: provision devuelve None y se rechaza."""
    _configure(monkeypatch, empty_fake_supabase)
    empty_fake_supabase.seed(
        "users",
        [{"id": 10**12 + 9, "auth_user_id": "another-auth-user", "email": "ana@example.test", "is_active": True}],
    )
    private_key, public_key = _ec_key_pair()
    _install_fake_jwk_client(monkeypatch, key=public_key)
    _install_fake_admin_api(
        monkeypatch,
        payload={"email": "ana@example.test", "email_confirmed_at": "2026-01-01T00:00:00Z"},
    )
    token = jwt.encode(_claims(), private_key, algorithm="ES256")

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(_bearer_request(token))
    assert exc.value.status_code == 401
    assert len(empty_fake_supabase.users) == 1


# ---------------------------------------------------------------------------
# Anti-CSRF para mutaciones autenticadas por cookie
# ---------------------------------------------------------------------------


def _cookie_request(monkeypatch, fake_supabase, method: str, origin: str | None) -> Any:
    _configure(monkeypatch, fake_supabase)
    fake_supabase.seed("users", [{"id": 55, "username": "cookie-user", "is_active": True, "plan": "professional", "subscription_status": "active"}])
    headers = {"Origin": origin} if origin is not None else {}
    return _request(headers=headers, cookies={auth_mod.SESSION_COOKIE_NAME: auth_mod.create_session_token(55)}, method=method)


def test_csrf_cookie_post_with_foreign_origin_rejected(monkeypatch, fake_supabase):
    request = _cookie_request(monkeypatch, fake_supabase, "POST", "https://evil.example.test")

    with pytest.raises(HTTPException) as exc:
        auth_mod.resolve_request_user(request)
    assert exc.value.status_code == 403


def test_csrf_cookie_post_with_matching_origin_allowed(monkeypatch, fake_supabase):
    request = _cookie_request(monkeypatch, fake_supabase, "POST", "https://app.example.test")

    assert auth_mod.resolve_request_user(request)["id"] == 55


def test_csrf_cookie_post_without_origin_allowed(monkeypatch, fake_supabase):
    request = _cookie_request(monkeypatch, fake_supabase, "POST", None)

    assert auth_mod.resolve_request_user(request)["id"] == 55


def test_csrf_cookie_get_with_foreign_origin_allowed(monkeypatch, fake_supabase):
    request = _cookie_request(monkeypatch, fake_supabase, "GET", "https://evil.example.test")

    assert auth_mod.resolve_request_user(request)["id"] == 55


def test_csrf_skipped_when_web_app_origin_not_configured(monkeypatch, fake_supabase):
    request = _cookie_request(monkeypatch, fake_supabase, "POST", "https://evil.example.test")
    monkeypatch.setattr(settings, "WEB_APP_ORIGIN", None)

    assert auth_mod.resolve_request_user(request)["id"] == 55


def test_csrf_bearer_post_with_foreign_origin_allowed(monkeypatch, fake_supabase):
    _configure(monkeypatch, fake_supabase)
    _seed_bearer_user(fake_supabase)
    private_key, public_key = _ec_key_pair()
    _install_fake_jwk_client(monkeypatch, key=public_key)
    token = jwt.encode(_claims(), private_key, algorithm="ES256")

    user = auth_mod.resolve_request_user(_bearer_request(token, method="POST", extra_headers={"Origin": "https://evil.example.test"}))

    assert user["auth_user_id"] == AUTH_USER_ID


# ---------------------------------------------------------------------------
# Wiring a través de las rutas FastAPI
# ---------------------------------------------------------------------------


def _client(monkeypatch, fake_supabase) -> TestClient:
    _configure(monkeypatch, fake_supabase)
    app = FastAPI()
    app.include_router(router)
    return TestClient(app)


def test_me_endpoint_accepts_bearer_token(monkeypatch, fake_supabase):
    _seed_bearer_user(fake_supabase)
    private_key, public_key = _ec_key_pair()
    _install_fake_jwk_client(monkeypatch, key=public_key)
    token = jwt.encode(_claims(), private_key, algorithm="ES256")
    client = _client(monkeypatch, fake_supabase)

    response = client.get("/api/web/me", headers={"Authorization": f"Bearer {token}"})

    assert response.status_code == 200
    assert response.json()["plan"] == "professional"


def test_delete_feed_rejects_foreign_origin_with_cookie(monkeypatch, fake_supabase):
    fake_supabase.seed("users", [{"id": 55, "username": "cookie-user", "is_active": True, "plan": "professional", "subscription_status": "active"}])
    fake_supabase.seed("feeds", [{"id": 7, "user_id": 55, "url": "https://source.test/feed", "is_active": True}])
    client = _client(monkeypatch, fake_supabase)
    client.cookies.set(auth_mod.SESSION_COOKIE_NAME, auth_mod.create_session_token(55))

    response = client.delete("/api/web/feeds/7", headers={"Origin": "https://evil.example.test"})

    assert response.status_code == 403
    assert len(fake_supabase.feeds) == 1


def test_delete_feed_allows_matching_origin_with_cookie(monkeypatch, fake_supabase):
    fake_supabase.seed("users", [{"id": 55, "username": "cookie-user", "is_active": True, "plan": "professional", "subscription_status": "active"}])
    fake_supabase.seed("feeds", [{"id": 7, "user_id": 55, "url": "https://source.test/feed", "is_active": True}])
    client = _client(monkeypatch, fake_supabase)
    client.cookies.set(auth_mod.SESSION_COOKIE_NAME, auth_mod.create_session_token(55))

    response = client.delete("/api/web/feeds/7", headers={"Origin": "https://app.example.test"})

    assert response.status_code == 204
    assert fake_supabase.feeds == []
