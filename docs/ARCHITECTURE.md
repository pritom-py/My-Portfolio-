# Architecture

The Next.js App Router renders portfolio pages on the server. Typed, local records in content/portfolio.ts feed the homepage, archive, case studies, writing, experience, skills and lab. Approved repository names drive optional cached GitHub API reads. The client components own interactive behaviors such as navigation, the architecture illustration, filter URL state and form feedback.

Contact uses a same-origin Next.js route with body-size, origin and schema checks. The route authenticates to FastAPI with a shared secret. FastAPI repeats validation, checks the honeypot, rate-limits a single process, and sends plain-text email through Resend. No persistent data store is needed.

## API

- GET /health returns HTTP 200 and a process health signal.
- POST /api/v1/contact accepts JSON name, email, subject, message and optional website with X-Portfolio-Secret.
- It returns HTTP 202 when Resend accepts the email, 403 for invalid proxy authentication, 413 for excessive body size, 422 for invalid input, 429 when rate limited, 502 for provider failures and 503 for unavailable configuration.
- Browser requests use POST /api/contact on the frontend. The FastAPI service does not grant browser CORS access.

## Homepage visualization

The homepage and its featured project cards are server-rendered. ParticleWave progressively loads a dedicated React Three Fiber scene. Only the decorative surface uses WebGL. The static procedural SVG keeps the visual available for reduced motion, initial rendering and unsupported devices. Project artwork uses small inline SVGs.