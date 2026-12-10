from unittest.mock import AsyncMock

import httpx
import pytest
from fastapi.testclient import TestClient

from app import main

client = TestClient(main.app)
payload = {"name": "Test Person", "email": "visitor@example.org", "subject": "Project inquiry", "message": "I would like to discuss a backend project."}
headers = {"X-Portfolio-Secret": "test-secret"}


@pytest.fixture(autouse=True)
def configure(monkeypatch):
    main.attempts.clear()
    for key, value in {"CONTACT_PROXY_SECRET":"test-secret", "RESEND_API_KEY":"test", "CONTACT_FROM":"hello@example.org", "CONTACT_TO":"owner@example.org"}.items():
        monkeypatch.setenv(key, value)


def test_health_and_reject_cross_origin():
    assert client.get("/health").json() == {"status": "ok"}
    assert client.post("/api/v1/contact", json=payload, headers={"Origin":"https://other.example"}).status_code == 403
    assert "access-control-allow-origin" not in client.get("/health", headers={"Origin":"https://other.example"}).headers


@pytest.mark.parametrize("change", [{"email":"invalid"}, {"website":"bot"}, {"message":"short"}, {"subject":"header\rinjection"}])
def test_validation(change):
    assert client.post("/api/v1/contact", json=payload | change, headers=headers).status_code == 422


def test_success_and_limit(monkeypatch):
    send = AsyncMock()
    monkeypatch.setattr(main, "deliver", send)
    for _ in range(3):
        assert client.post("/api/v1/contact", json=payload, headers=headers).status_code == 202
    assert client.post("/api/v1/contact", json=payload, headers=headers).status_code == 429
    assert send.await_count == 3


def test_unconfigured(monkeypatch):
    monkeypatch.delenv("RESEND_API_KEY")
    assert client.post("/api/v1/contact", json=payload, headers=headers).status_code == 503


@pytest.mark.parametrize("status,body,expected", [(200,{"id":"receipt"},202), (200,{},502), (503,{},502)])
def test_provider_response(monkeypatch,status,body,expected):
    real_client = httpx.AsyncClient
    transport = httpx.MockTransport(lambda request: httpx.Response(status,json=body,request=request))
    monkeypatch.setattr(main.httpx,"AsyncClient",lambda **kwargs:real_client(transport=transport,**kwargs))
    assert client.post("/api/v1/contact",json=payload,headers=headers).status_code == expected
