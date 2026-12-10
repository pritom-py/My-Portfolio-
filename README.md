# Pritom Sarker — Developer portfolio

A Next.js App Router portfolio for Python development, backend engineering, automation and applied AI. The reference-led Emerald Intelligence homepage includes a procedural WebGL particle wave with a static fallback. For a predictable capture, open /?wave=snapshot. A small FastAPI service handles contact inquiries when configured.

## Develop

Use Node.js 22 and npm. From the project root run:

    npm ci
    npm run dev

Open http://localhost:3000. Edit approved portfolio records in content/portfolio.ts. Add a resume PDF or photo to public/ and configure its path when available.

## Verify

    npm run lint
    npm run typecheck
    npm run build
    npx playwright install
    npm test

The Playwright suite starts the production build and captures layouts at three viewport sizes. For contact checks, open backend/ and run:

    python -m venv .venv
    python -m pip install --upgrade pip
    python -m pip install ".[test]"
    python -m pytest
    python -m uvicorn app.main:app

Activate the virtual environment before installing. See [deployment](docs/DEPLOYMENT.md), the [visual comparison](docs/VISUAL_COMPARISON.md), and the [content checklist](docs/CONTENT_CHECKLIST.md).
