# Concerns

Last reviewed against the `Instrument` redesign (`1c4f795`).

## Open

- **No automated tests.** `playwright` is a devDependency, but it drives
  `scripts/make-og.mjs` (OG image rendering) — there is no test suite. With
  client-side routing, a canvas scene and an IntersectionObserver reveal system,
  a regression is easy to ship unnoticed. A handful of Playwright smoke tests
  (each route renders, deep links resolve, reduced-motion path taken) would
  cover most of the risk cheaply.
- **Content lives in one file.** `src/data/portfolio.js` is 502 lines. Fine
  today; worth splitting per collection (work / experiments / credentials) if it
  keeps growing.
- **The OG image is generated manually.** `npm run og` must be re-run whenever
  the headline or role copy changes, or the social preview silently drifts out
  of sync with the site. A build-step or CI check would remove the footgun.
- **Canvas hero cost on low-end devices.** The point cloud is cheap (2.4 kB, no
  WebGL) and `prefers-reduced-motion` short-circuits it, but it is still a
  per-frame main-thread cost. Worth measuring on a real low-end Android before
  adding anything to that scene.

## Resolved by the redesign

Kept for context — these were the drivers for the rebuild.

- ~~**Cluttered layout**~~ — rebuilt on the Instrument design system: hairline
  rules, a measured grid, one accent colour.
- ~~**Typography contributing to clutter**~~ — replaced with a single fluid
  1.25-ratio scale clamped between 360px and 1440px.
- ~~**Mesh gradients and glassmorphism hurting low-end performance**~~ — both
  removed. `three.js` (511 kB) became Canvas 2D (2.4 kB) and `framer-motion`
  (~123 kB, ~470 ms of start-up work) became CSS transitions plus one shared
  IntersectionObserver.
- ~~**SEO via `react-helmet-async`**~~ — now React 19 native document metadata;
  the dependency is gone. Runtime dependencies went from 10 to 3.
