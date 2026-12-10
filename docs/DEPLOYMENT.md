# Deployment

Deploy the repository root as a Next.js project on a Node-capable host. On Vercel select the Next.js framework and set SITE_URL to the final HTTPS origin. This populates canonical URLs and the sitemap. Confirm hosting terms under the authorized account before deployment. The site can run with a direct email link once the public inbox is approved.

For the form, deploy backend/ as a Python service. Install with python -m pip install . and start with python -m uvicorn app.main:app --host 0.0.0.0 --port "$PORT". Use /health for health checks. Use one worker and one replica with the current process-local rate limiter. Use shared rate-limit state before scaling beyond that.

Set an identical high-entropy CONTACT_PROXY_SECRET on both hosts. Set CONTACT_API_URL to the backend HTTPS origin on the frontend. On the backend set RESEND_API_KEY, CONTACT_FROM to a verified sender, and CONTACT_TO to the approved recipient. Keep all credentials server-side. Smoke test delivery with permission before enabling the form on the public site.

- [Next.js deployment documentation](https://nextjs.org/docs/app/getting-started/deploying)
- [Vercel Next.js documentation](https://vercel.com/docs/frameworks/full-stack/nextjs)
- [Resend email API documentation](https://resend.com/docs/api-reference/emails/send-email)
