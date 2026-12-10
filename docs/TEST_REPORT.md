# Test report

Executed locally on Windows with Node.js 22.17.1, Next.js 16.5.1, Python 3.13.5 and Lighthouse 12.8.2.

| Check | Result |
| --- | --- |
| ESLint | Passed |
| Strict TypeScript | Passed |
| Next.js production build | Passed. The local build omitted SITE_URL and used localhost for the social image base. |
| Playwright | 12 passed across Chromium, Firefox and WebKit. All four Chromium checks passed again after a final demo-label edit. |
| FastAPI pytest | 10 passed. Starlette emitted a test-client dependency deprecation warning. |
| Browser contact smoke | Passed with a local mock backend. Validated required fields, cross-origin rejection, proxy authentication, accepted delivery response and rate-limit feedback. |
| Markdown rendering smoke | Passed with synthetic source. Verified outline links and anchors, highlighted code and rendered copy control. |
| npm dependency audit | Zero known vulnerabilities reported by npm install. |
| Python dependency audit | Zero known vulnerabilities after upgrading local pip to 26.3. The local editable application itself was excluded by pip-audit. |

Playwright verified page navigation and 404s, archive filters and shareable URL state, case-study navigation, email and repository targets, resume download, reduced-motion keyboard controls, and absence of detected WCAG A/AA homepage violations with Axe. The homepage showed no horizontal overflow at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px in all three engines.

## Lighthouse

Local homepage audit against the production build. Scores are out of 100.

| Preset | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop | 100 | 100 | 100 | 100 | 0.68 s | 0 | 18 ms |
| Mobile | 81 | 100 | 100 | 100 | 3.04 s | 0 | 528 ms |

Mobile performance and LCP missed the 95 and 2.5-second targets. Lighthouse lab data does not provide real-user INP. Live inbox delivery, real-user Core Web Vitals and search indexing require the deployed services.

## Screenshot artifacts

Full-page Chromium captures were inspected at [desktop 1440px](../test-results/final-chromium/portfolio-mobile-menu-and-responsive-widths-chromium/home-1440.png), [tablet 768px](../test-results/final-chromium/portfolio-mobile-menu-and-responsive-widths-chromium/home-768.png), and [mobile 390px](../test-results/final-chromium/portfolio-mobile-menu-and-responsive-widths-chromium/home-390.png). Raw [mobile](../test-results/lighthouse-mobile-final.json) and [desktop](../test-results/lighthouse-desktop-final.json) audits are in the local test results folder.
