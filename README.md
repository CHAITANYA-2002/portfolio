# Chaitanya Khurana — Portfolio

Personal engineering portfolio. Case studies, experience, capabilities, research
and IP, presented on a small hand-rolled design system.

**Live:** https://ckpr.netlify.app

## Design system — "Instrument"

The site is built around one idea: it should read like a precision instrument.
Hairline rules as structure, monospace metadata, a measured grid, and a single
brass accent doing all the emphasis work.

The rules that keep it coherent:

- **One accent.** `--color-brass` is the only chromatic colour. Hierarchy is
  carried by tonal weight, not by hue. Multiple accent colours make everything
  look equally important, which means nothing does.
- **Warm whites.** Text is `#F4F3F0`, not `#FFFFFF`. Pure white on near-black
  visibly vibrates.
- **Tokens first.** Colour, type scale, spacing, radii, easing and elevation all
  live in `src/styles/tokens.css`. Components reference tokens, never literals.
- **Fluid type.** A 1.25-ratio scale (`--step--1` … `--step-7`) clamped between
  360px and 1440px, so nothing needs a per-breakpoint font size.
- **Motion serves reading.** Reveals fire once. `prefers-reduced-motion` is
  honoured globally in CSS and per-component in JS.

Contrast is verified, not assumed:

| Token | On page | On card |
|---|---|---|
| `--color-text-1` | 15.9:1 | — |
| `--color-text-2` | 8.2:1 | — |
| `--color-text-3` | 5.3:1 | 5.0:1 |
| `--color-brass` | 9.6:1 | — |

## Tech stack

| Area | Tool |
|---|---|
| Framework | React 19 |
| Build | Vite 8 (rolldown) |
| Routing | React Router 7 |
| Styling | Tailwind CSS v4 (`@theme`) + a component layer |
| Animation | CSS transitions/keyframes + one shared IntersectionObserver |
| Hero scene | Canvas 2D |
| Metadata | React 19 native document metadata |
| Quality | ESLint |

Three runtime dependencies: `react`, `react-dom`, `react-router-dom`.

**Things deliberately not used, and why:**

- **three.js** — the hero is a drifting point cloud whose edges form and
  dissolve by distance threshold. That's points and lines, so it's Canvas 2D
  with a hand-rolled perspective projection: 511 kB → 2.4 kB.
- **framer-motion** — a motion component per revealed element made it the
  largest main-thread cost on the page. CSS transitions plus one shared
  IntersectionObserver do the same job. Removing it cut ~123 kB and ~470 ms of
  start-up work. The two things that genuinely need JS (magnetic buttons,
  scroll-linked rails) use a small lerp helper.
- **react-helmet-async** — React 19 hoists `<title>`/`<meta>`/`<link>` itself.
- **`content-visibility: auto`** — tried and reverted. A skipped subtree isn't
  rendered, so IntersectionObserver never fires inside it and scroll reveals
  stayed permanently invisible. No measurable win, real correctness cost.

## Measured

Lighthouse 12, median of 5 runs against `vite preview`:

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Desktop | **100** | **100** | **100** | **100** |
| Mobile | **86** | **100** | **100** | **100** |

Desktop: FCP 0.5 s, LCP 0.6 s, TBT ~30 ms, CLS 0.
Mobile (Moto G Power, 4× CPU throttle, slow 4G): FCP 1.9 s, LCP 2.6 s,
TBT ~370 ms, CLS 0.

Mobile performance is bounded by React hydrating the full page. All content
ships in the initial render on purpose — deferring below-fold sections would
lift the score but risks them not being indexed on a client-rendered site.
Prerendering is the honest fix if that number needs to move.

## Structure

```text
src/
├── components/       # Nav, Footer, SEO, CommandPalette, HeroScene, ui primitives
├── sections/         # One file per home-page section
├── pages/            # Route components
├── lib/              # motion vocabulary, shared hooks
├── data/             # portfolio.js — single source of content
└── styles/           # tokens.css, globals.css
```

`src/data/portfolio.js` is the only place content lives. Routes, the sitemap,
the command palette and the work filters are all derived from it, so adding a
project needs exactly one edit.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5199
npm run build      # production build + sitemap
npm run preview
npm run lint
npm run og         # regenerate public/og.png
```

## Notes

- `public/_redirects` is required. Without it Netlify 404s every route but `/`
  on refresh or direct link.
- `npm run og` renders the 1200×630 social card via Playwright. Re-run it when
  the hero headline or role copy changes — X and LinkedIn will not render an
  SVG `og:image`.
- The sitemap is generated at build time from `portfolio.js` by a small Vite
  plugin, so project routes can't drift out of it.
- The Lab page reads the GitHub API unauthenticated (60 requests/hour) and
  caches to `sessionStorage` for 30 minutes, with an explicit rate-limit state.
