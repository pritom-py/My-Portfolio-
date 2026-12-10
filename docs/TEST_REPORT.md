# Emerald Intelligence verification

## Browser, build and backend checks

- ESLint, strict TypeScript and the Next.js production build completed. Build-time metadata used localhost because SITE_URL was unset.
- Playwright passed 12 tests across Chromium, Firefox and WebKit. The suite covers navigation, 404s, the project archive and query persistence, source and contact links, resume download, mobile menu focus and Escape handling, reduced motion, and the absence of detected Axe A/AA homepage violations.
- Homepage overflow checks covered 320, 375, 390, 430, 768, 1024, 1280, 1440, 1672 and 1920px.
- A dedicated Chromium run captured the live renderer at three desktop sizes and exercised the pause button and simulated WebGL context loss. The comparison capture uses a fixed shader time. Tablet and mobile screenshots use the static reduced-motion presentation.
- The FastAPI pytest suite passed 10 tests. Starlette emitted its test-client dependency deprecation warning. The integration uses a mock email provider for testing and requires live credentials for inbox verification.
- npm reported zero known vulnerabilities after dependency installation. The Python runtime dependencies are unchanged from the previous audit.

The [visual comparison](VISUAL_COMPARISON.md) links all eleven browser screenshots. Physical-device GPU frame rates and real-user INP remain unmeasured.

## Lighthouse 12.8.2

Local Chrome audits of the production homepage.

| Preset | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop | 70 | 100 | 100 | 100 | 0.80 s | 0 | 924 ms |
| Mobile | 62 | 100 | 100 | 100 | 3.32 s | 0 | 2,638 ms |

Both performance scores missed the target above 90. Mobile LCP exceeded 2.5 seconds. CLS was within target. The source-map diagnostic reported one large minified script without a public source map. The local lab runs do not measure real-user INP or device GPU frame rates. Raw reports are in test-results/emerald-desktop.json and test-results/emerald-mobile.json.