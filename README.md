# Digital Supply Template

A storefront template for digital goods and subscriptions, built with **Astro**, **TypeScript**, **SCSS** and **Svelte**. Bilingual (ES/EN), installable as a PWA, and secret-scanned with **gitleaks** on every commit and pull request.

It ships in **demo mode**: no backend, no payment provider and no keys are needed to run it.

## Stack

| Layer | Tool | Used for |
|---|---|---|
| Framework | Astro 5 | Static pages, routing, i18n, sitemap |
| Language | TypeScript (strict) | Data, cart logic, auth, i18n |
| Styles | SCSS | Design tokens, base and component styles |
| Interactivity | Svelte 5 | Catalog filter, cart drawer, checkout, sign-in |
| Auth (optional) | Firebase Auth | Google sign-in, loaded on demand |
| Tests | Vitest | Cart logic, catalogue data, translation parity |
| Security | gitleaks | Pre-commit hook and GitHub Action |

Only the interactive parts ship JavaScript. Everything else is static HTML.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321/digital-supply-template/es/
```

Other scripts:

```bash
npm run check      # astro check (types)
npm test           # unit tests
npm run build      # type check + production build into dist/
npm run preview    # serve the production build
npm run leaks      # scan the repository history with gitleaks
```

## Make it yours

| What | Where |
|---|---|
| Brand name, currency, support email | `src/config/site.ts` |
| Products, prices (in cents), variants | `src/data/products.ts` |
| Copy in Spanish and English | `src/i18n/es.ts`, `src/i18n/en.ts` |
| Colours, radius, spacing | `src/styles/_tokens.scss` |
| Pages | `src/pages/[lang]/` |
| Interactive components | `src/components/svelte/` |

The Spanish and English dictionaries must keep the same keys: a test fails if they drift.

### Deploy path

The site is configured for GitHub Pages under `/digital-supply-template`. To deploy elsewhere set `SITE_URL` and `BASE_PATH`:

```bash
SITE_URL=https://example.com BASE_PATH=/ npm run build
```

### Optional: Google sign-in

Copy `.env.example` to `.env` and fill the four `PUBLIC_FIREBASE_*` values from your Firebase web app. They are public web-app settings. Never put a service-account key in this project. Without them, sign-in runs in demo mode.

## Project structure

```text
src/
  config/       brand and category settings
  data/         product catalogue
  i18n/         es / en dictionaries and helpers
  lib/          cart store, auth, money formatting
  styles/       SCSS tokens, base, components
  layouts/      Base layout (SEO, hreflang, PWA)
  components/   Astro components and svelte/ islands
  pages/        [lang]/ routes, 404, root redirect
public/         manifest, service worker, icon, robots.txt
tests/          Vitest suites
.github/        CI, deploy and secret-scan workflows
```

## Secret scanning

- **Locally:** `.githooks/pre-commit` runs `gitleaks protect --staged` before each commit. `npm install` enables it by setting `core.hooksPath`. Install gitleaks with `brew install gitleaks`.
- **In GitHub:** `.github/workflows/gitleaks.yml` scans the full history on every push and pull request, and weekly.
- **Config:** `.gitleaks.toml` extends the default rules and ignores only `.env.example` and generated files.

## Production notes

This is a template, not a finished shop. Before selling anything, connect a real payment provider and a back end for orders and delivery. The checkout only records a demo order in the browser.

## License

[MIT](LICENSE) © 2026 Pablo Flores
