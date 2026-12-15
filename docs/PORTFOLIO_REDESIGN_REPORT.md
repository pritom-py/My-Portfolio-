# Portfolio redesign report

## 1. Pages redesigned

| Page | What it includes |
| --- | --- |
| Home | Portrait and Python code hero, technology strip, About preview, services, skills, featured projects, experience, system architecture, development process, GitHub and contact |
| About | Passport photograph, biography, chronological career and education timeline, values, languages and original résumé links |
| Skills | Six groups with named tools, examples and links to projects |
| Projects | Six projects with category buttons, search, technology filtering, sorting and shareable filter state |
| Project details | Six case studies with contribution, architecture, implementation details, related projects and repository or demo links where available |
| Experience | Work timeline, education, training, certifications and original résumé links |
| Contact | Email, phone, GitHub, LinkedIn, WhatsApp and an inquiry form |

The existing Blog, Lab and custom 404 routes are still available. The long-form Home page shows three projects initially and offers three more through the More Projects control. The TASIN Enterprise walkthrough is available from Home and its case study.

## 2. Shared components

`components/portfolio-design.tsx` provides project and résumé actions, technology icons, service cards, section headings, social links, architecture and inner-page hero graphics. `components/ui.tsx` provides the shared page hero, footer, project cards and architecture previews. The existing navigation, project archive, video player and contact form are wired into the updated layouts.

## 3. Original résumé and functionality

View Resume opens [the original PDF](../public/pritom-sarker-resume.pdf) directly in the browser’s PDF viewer. Download CV saves that same file. Both controls use the same URL on Home, About, Experience and Contact. The PDF response and the original supplied file have the same SHA-256.

```text
eaef8bc657e7f3abe2a09e7ee396a371217e8e0b8e79b4572e5a57c5b7d31969
```

Project filter state survives reloads. The TASIN video player loads Google Drive on request and offers a direct Drive link. Browser tests verified the configured GitHub, LinkedIn, email, résumé and WhatsApp destinations.

## 4. Motion and design assets

Home uses the supplied hoodie portrait, blue-violet circle, dotted accents and a floating, syntax-highlighted Python card. The inner pages share a hero structure with the supplied passport photo on About and small technical graphics on the other pages. CSS and SVG handle hero entrances, card reveals, navigation indicators, technical connections and hover states. Reduced-motion mode suppresses animation and shows content immediately. Both portraits are optimized as WebP.

## 5. Browser and visual verification

Playwright checked Home at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 pixels for horizontal overflow in Chromium, Firefox and WebKit. The six main internal page layouts were checked at 390 and 1440 pixels. The mobile menu moves focus to navigation when opened and restores focus on Escape. The Home page passed the automated Axe WCAG 2.1 A and AA checks used in the suite.

The desktop Home capture was compared with the supplied board for navigation alignment, heading and button scale, portrait, circle, code card, color, card proportions and spacing. The supplied CV and existing project records determined the content. Project visuals use labeled architecture previews where authentic screenshots were unavailable.

## 6. Build, automated tests and performance

| Check | Result |
| --- | --- |
| Production build, ESLint, standalone TypeScript | Passed |
| Playwright | 18 passed across Chromium, Firefox and WebKit |
| FastAPI pytest | 10 passed. The installed Starlette test client emitted a deprecation warning |
| Local configured contact flow | Verified forwarding, acceptance, rate-limit feedback and cross-origin rejection against a local mock |
| Local Home animation and additional projects | Verified motion is enabled under the default preference, all six projects can be revealed, and all six case-study URLs respond |

Lighthouse 12.8.2 ran against the Home page in a local production build with simulated throttling. The longest tasks in both traces were unattributed, which limits diagnosis from these runs.

| Preset | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 55 | 100 | 100 | 100 | 3.8 s | 0 | 5,910 ms |
| Desktop | 71 | 100 | 100 | 100 | 0.8 s | 0 | 780 ms |

The mobile and desktop performance scores are below Lighthouse’s 90-point green threshold. Local results include measurable blocking time and should be interpreted as lab measurements.

## 7. Browser screenshots

| Desktop | Mobile |
| --- | --- |
| [Home, full page](screenshots/violet/home-1440.png) | [Home, full page](screenshots/violet/home-390.png) |
| [About](screenshots/violet/about-1440.png) | [Navigation](screenshots/violet/mobile-navigation.png) |
| [Skills](screenshots/violet/skills-1440.png) | [Project cards](screenshots/violet/projects-390.png) |
| [Projects](screenshots/violet/projects-1440.png) | [Contact form](screenshots/violet/contact-390.png) |
| [TASIN Enterprise case study](screenshots/violet/case-study-1440.png) | |
| [Experience](screenshots/violet/experience-1440.png) | |
| [Contact](screenshots/violet/contact-1440.png) | |

## 8. Content and configuration

The project cards use architecture illustrations for projects without genuine screenshots in the repository. Experience dates, roles, and academic information use the supplied CV and existing records. Skills and project outcomes use the available evidence.

The contact form prepares an email draft when `CONTACT_API_URL` and `CONTACT_PROXY_SECRET` are absent. The production hostname belongs in `SITE_URL` for canonical URLs and social image metadata. The local test build used Next.js’s localhost metadata fallback.

## 9. Verification limits

Real inbox delivery, WhatsApp account availability and playback under Google Drive’s live sharing rules were outside the local browser checks. The TASIN player was exercised against a mocked preview endpoint. Lighthouse measured a local build. Production field data and real-user interaction timing remain unmeasured.

## 10. Main files

- `app/page.tsx`, `app/about/page.tsx`, `app/skills/page.tsx`, `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`, `app/experience/page.tsx` and `app/contact/page.tsx`
- `app/globals.css`, `app/template.tsx`, `app/sitemap.ts`, `app/opengraph-image.tsx` and `app/icon.svg`
- `components/portfolio-design.tsx`, `components/ui.tsx`, `components/reveal.tsx`, `components/nav.tsx`, `components/contact-form.tsx` and `components/project-archive.tsx`
- `content/portfolio.ts` and `content/projects.ts`
- `public/pritom-hero.webp`, `public/pritom-passport.webp` and `tests/portfolio.spec.ts`
