import asyncio
import os
import secrets
import time
from collections import deque
from typing import Annotated

import httpx
from fastapi import FastAPI, Header, HTTPException, Request
from pydantic import BaseModel, ConfigDict, EmailStr, StringConstraints

app = FastAPI(title="Portfolio contact", docs_url=None, redoc_url=None, openapi_url=None)
window = 600
attempts: deque[tuple[float, str]] = deque()
rate_lock = asyncio.Lock()

Name = Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=100, pattern=r"^[^\x00-\x1f\x7f]+$")]
Subject = Annotated[str, StringConstraints(strip_whitespace=True, min_length=3, max_length=140, pattern=r"^[^\x00-\x1f\x7f]+$")]
Message = Annotated[str, StringConstraints(strip_whitespace=True, min_length=20, max_length=4000)]


class Inquiry(BaseModel):
    model_config = ConfigDict(extra="forbid")
    name: Name
    email: EmailStr
    subject: Subject
    message: Message
    website: Annotated[str, StringConstraints(max_length=200)] = ""


@app.get("/health")
async def health():
    return {"status": "ok"}


async def reserve_attempt(email: str):
    now = time.monotonic()
    async with rate_lock:
        while attempts and attempts[0][0] <= now - window:
            attempts.popleft()
        if len(attempts) >= 20 or sum(key == email for _, key in attempts) >= 3:
            raise HTTPException(429, "Rate limit reached", headers={"Retry-After": str(window)})
        attempts.append((now, email))


async def deliver(inquiry: Inquiry, *, token: str, sender: str, recipient: str):
    payload = {
        "from": sender,
        "to": [recipient],
        "reply_to": inquiry.email,
        "subject": "Portfolio inquiry: " + inquiry.subject,
        "text": f"From: {inquiry.name} <{inquiry.email}>\n\n{inquiry.message}",
    }
    try:
        async with httpx.AsyncClient(timeout=7) as client:
            response = await client.post(
                "https://api.resend.com/emails",
                headers={"Authorization": f"Bearer {token}"},
                json=payload,
            )
            response.raise_for_status()
            provider_id = response.json().get("id")
            if not isinstance(provider_id, str) or not provider_id:
                raise ValueError("Missing provider receipt")
    except (httpx.HTTPError, ValueError, AttributeError) as exc:
        raise HTTPException(502, "Email delivery unavailable") from exc


@app.post("/api/v1/contact", status_code=202)
async def contact(request: Request, x_portfolio_secret: Annotated[str, Header()] = ""):
    expected = os.getenv("CONTACT_PROXY_SECRET", "")
    if not expected or not secrets.compare_digest(x_portfolio_secret.encode(), expected.encode()):
        raise HTTPException(403, "Forbidden")
    token, sender, recipient = (os.getenv(name) for name in ("RESEND_API_KEY", "CONTACT_FROM", "CONTACT_TO"))
    if not token or not sender or not recipient:
        raise HTTPException(503, "Email delivery unavailable")
    body = bytearray()
    async for chunk in request.stream():
        if len(body) + len(chunk) > 32768:
            raise HTTPException(413, "Request too large")
        body.extend(chunk)
    try:
        inquiry = Inquiry.model_validate_json(body)
    except ValueError as exc:
        raise HTTPException(422, "Invalid contact fields") from exc
    if inquiry.website:
        raise HTTPException(422, "Invalid contact fields")
    await reserve_attempt(inquiry.email.casefold())
    await deliver(inquiry, token=token, sender=sender, recipient=recipient)
    return {"accepted": True}
