# Portfolio Redesign — Engineering Handoff

**Branch:** `redesign/instrument` (4 commits, branched off `master`)
**Status:** complete, builds clean, not merged, not pushed
**Live target:** https://ckpr.netlify.app (Netlify, SPA)
**Local:** `npm run dev` → http://localhost:5199

This document is for whoever picks the branch up next — to review it, extend it,
or merge it. It covers what changed and why, the parts that are non-obvious, the
decisions you might want to overrule, and the things left undone.

---

## 1. TL;DR

A complete rethink of the portfolio, not an iteration on the old one. Content
(`src/data/portfolio.js`) and branding (graphite + brass, Cormorant display
serif, the `Chaitanya.` wordmark) are preserved verbatim. Layout, type, motion,
navigation, routing and component architecture are all new, built on a small
in-house design system called **"Instrument."**

Alongside the redesign, several bugs that were **live in production** were fixed
(routes 404ing on refresh, wrong canonical domain, blank social previews). The
dependency count went from 10 to 3, and the site now scores **100/100/100/100**
on desktop Lighthouse and **86/100/100/100** on throttled mobile.

Merge is a fast-forward-safe `git merge redesign/instrument` from `master`.
Nothing outside this repo was touched except one line in a sibling repo's
`.claude/launch.json` (see §11).

---

## 2. How to run

```bash
npm install
npm run dev        # http://localhost:5199 (strict port)
npm run build      # production build → dist/, also writes dist/sitemap.xml
npm run preview    # serve the build on :5200
npm run lint       # eslint, must be clean
npm run og         # regenerate public/og.png (needs Playwright chromium)
```

Node 22, npm 9. The dev port is 5199 (not Vite's default 5173) because a
sibling project already holds 5173 on this machine; `strictPort` makes a
collision fail loudly instead of silently hopping ports.

---

## 3. Stack & dependencies

| Area | Choice |
|---|---|
| Framework | React 19 |
| Build | Vite 8 (rolldown engine) |
| Routing | React Router 7 (`BrowserRouter`) |
| Styling | Tailwind CSS v4 (`@theme` in CSS, **no `tailwind.config.js`**) |
| Animation | CSS transitions/keyframes + one shared IntersectionObserver |
| Hero scene | Canvas 2D |
| Metadata | React 19 native document metadata (no helmet) |
| Lint | ESLint flat config |

**Runtime dependencies — all three:** `react`, `react-dom`, `react-router-dom`.

Removed during the redesign, each with a reason it is worth *not* re-adding:

- **three.js** — the hero is points and lines; Canvas 2D does it in 2.4 kB vs
  511 kB.
- **framer-motion** — a motion component per revealed element was the largest
  main-thread cost on the page. CSS + one observer replaced it (−123 kB,
  ~−470 ms start-up). See §7.
- **react-helmet-async** — React 19 hoists `<title>`/`<meta>`/`<link>` itself.
- **clsx, tailwind-merge, lucide-react, react-countup** — installed but never
  imported.

If you find yourself reaching for an animation library again, read §7 first —
the removal was deliberate and measured, not incidental.

---

## 4. Architecture

```text
src/
├── main.jsx              # createRoot + BrowserRouter
├── App.jsx               # routes, ScrollManager, error boundary, route-change anim
├── data/
│   ├── portfolio.js      # SINGLE SOURCE OF CONTENT (projects, experience, skills…)
│   └── repoNotes.js      # authored context for specific GitHub repos (Lab page)
├── lib/
│   ├── hooks.js          # useReducedMotion, useMediaQuery, useSpotlight,
│   │                     #   useScrollSpy, useIdle, useScrollLock
│   ├── reveal.js         # scroll-reveal system (see §7) + useRevealSpotlight
│   └── motion.js         # EASE constant + lerpLoop() helper for JS-driven motion
├── components/
│   ├── Nav.jsx           # sticky header, scroll-spy indicator, mobile sheet, ⌘K trigger
│   ├── CommandPalette.jsx# ⌘K / "/" launcher (lazy-loaded)
│   ├── Footer.jsx
│   ├── SEO.jsx           # per-route title/description/canonical/robots/JSON-LD
│   ├── HeroScene.jsx     # Canvas 2D "latent lattice"
│   ├── ProjectSignature.jsx # deterministic generated schematic per project
│   ├── ui.jsx            # Reveal, RevealGroup, Magnetic, SectionHead, TagRow, CopyButton
│   ├── BrandIcons.jsx    # GitHub, LinkedIn, Mail, WhatsApp SVGs
│   └── ErrorBoundary.jsx
├── sections/             # one file per home-page section, composed by pages/Home
│   ├── Hero, Signals, Work, Journey, Skills, Research, Credentials, ContactCTA
├── pages/                # one per route
│   ├── Home, WorkIndex, CaseStudy, Contact, Experiments, NotFound
└── styles/
    ├── tokens.css        # design tokens (@theme + :root vars)
    └── globals.css       # base, component primitives, animation keyframes, utilities
```

**Routes** (all client-side; SPA fallback via `public/_redirects`):

| Path | Page | Notes |
|---|---|---|
| `/` | Home | eight sections, eager-loaded (first paint) |
| `/work` | WorkIndex | filterable archive of all projects |
| `/work/:id` | CaseStudy | full case study; `:id` = `project.id` |
| `/contact` | Contact | validated `mailto:` form + channels |
| `/experiments` | Experiments | live GitHub repos ("Lab") |
| `*` | NotFound | 404, `noindex` |

Everything but Home is `lazy()`-loaded in `App.jsx`, so the landing page's
first paint doesn't pull the other routes' code.

---

## 5. The design system — "Instrument"

The concept: the site reads like a precision engineering instrument. Hairline
rules as structure, monospace metadata as an "instrument readout" voice, a
measured grid, section numbering (`01`…`05`) like plates in a technical
document, and **a single brass accent** doing all the emphasis.

### Tokens (`src/styles/tokens.css`)

Everything visual is a token. Components reference `var(--…)`, never literals.

- **Substrate:** `--color-ink-0…4` (page floor → card hover), graphite.
- **Hairlines:** `--color-line-1…3` (increasing opacity white).
- **Text:** `--color-text-1…3`. Warm whites — text-1 is `#F4F3F0`, not
  `#FFFFFF`; pure white on near-black vibrates.
- **Accent:** `--color-brass` (`#C7B27A`) and `--color-brass-lit`. **The only
  chromatic colour on the site.** This is load-bearing — see the critical rule
  below.
- **Type scale:** `--step--1`…`--step-7`, a fluid 1.25 ratio clamped between
  360px and 1440px. Nothing needs a per-breakpoint font-size.
- **Motion:** `--ease-out`, `--dur-1…3`. Reduced-motion collapses the durations
  to 1ms globally (see §8).

### The one critical design rule

**Hierarchy is carried by tonal weight, never by hue.** The *previous* build
tinted tags across four accent colours (sapphire/emerald/violet/gold) chosen by
`String.includes()` keyword matching on the tag text. That single decision was
the biggest reason the old site read as templated — when everything is
emphasised, nothing is.

The replacement: tags are neutral by default (`.tag`); the primary stack gets
`.tag--lit` (a faint brass tint). Never light up all three tiers of a tag group.
If you add UI, resist introducing a second accent colour. That's the whole
identity.

### Component primitives (`globals.css` `@layer components`)

`.shell` (max-width container), `.section` (vertical rhythm), `.panel`,
`.btn`/`.btn-primary`/`.btn-ghost`, `.tag`/`.tag--lit`, `.field`, `.mono-label`,
`.display`/`.heading`/`.subheading`/`.lede`, `.readout`, `.rule` (hairline with
a brass tick), `.spotlight` (cursor-follow glow), `.link-draw`.

---

## 6. Content model — `src/data/portfolio.js`

**This is the single source of truth for all content.** Adding a project is one
edit here; everything else derives from it:

- routes (`/work/:id` resolves `id` against `projects`)
- the sitemap (generated at build time — see §9)
- the command palette entries
- the `/work` filter chips (derived from `hardSkills` frequency)
- the home "Selected work" vs "archive" split (via `featured: true`)

Shape (abbreviated): `projects[]` each with `id, title, outcome, problem,
approach, impact, challenge, results[], highlights[], techStack[], hardSkills[],
softSkills[], liveUrl?, featured?`. Plus `experience[]`, `skills{}` (4 named
categories), `publications[]`, `patents[]`, `certifications[]`, `education[]`,
`metrics[]`.

`repoNotes.js` is separate: authored architecture/rationale/capability notes
for ~9 named GitHub repos, keyed by a substring of the repo name. Repos without
a note fall back to their real GitHub description on the Lab page.

---

## 7. Motion system (read before touching animation)

There is **no animation library**. Two mechanisms cover everything:

### A. Scroll reveals — `src/lib/reveal.js`

The site reveals ~50 elements on scroll. The old approach (a `framer-motion`
component per element) made the library the single biggest main-thread cost. The
replacement:

- A CSS class `.reveal` starts an element hidden+offset **only under
  `prefers-reduced-motion: no-preference`**; `.is-in` animates it in.
- **One module-level `IntersectionObserver`** for the whole document adds
  `.is-in` and unobserves. Not one observer per element.
- `useReveal(delayMs)` attaches the ref and sets a per-element stagger delay.
- `useRevealSpotlight()` merges the reveal ref with the cursor-spotlight ref so
  a card needs one ref prop.

**Failure-mode design (important):** because `.reveal` only hides under
no-preference, a broken observer degrades to *visible*, never invisible. And an
instant jump that skips an element (scroll restoration, a `#hash` deep link)
never crosses the observer threshold — so there's a second, rAF-throttled
`scroll` sweep that force-shows anything now above the viewport. This is why
`content-visibility: auto` was reverted (§10): it stopped the observer firing
and left content permanently invisible.

### B. JS-driven interactions — `src/lib/motion.js` `lerpLoop()`

Two things genuinely need per-frame JS. Both write transforms straight to the
node (no React render per frame) and both are disabled under reduced motion:

- **`Magnetic`** (`ui.jsx`) — buttons that pull toward the cursor.
- **Journey rail fill** (`sections/Journey.jsx`) and **Nav scroll progress /
  scroll-spy indicator** (`components/Nav.jsx`) — scroll-linked, rAF-throttled.

### C. Declarative entrances — CSS keyframes in `globals.css`

`.anim-rise`, `.anim-fade`, `.anim-mask`, `.anim-page` (route change),
`.anim-pop` (palette), `.tag-pop`, `.anim-scroll-hint`. All gated behind
`prefers-reduced-motion: no-preference`.

### The Canvas hero — `components/HeroScene.jsx`

A "latent lattice": a drifting point cloud whose edges are drawn only between
neighbours within a distance threshold, so the mesh continuously forms and
dissolves. Deliberately Canvas 2D with a hand-rolled perspective projection.
Performance guards: 30fps cap, edge graph rebuilt every 3rd frame, node count
58/30 (desktop/mobile), DPR capped at 1.25, and it **pauses when offscreen or
the tab is hidden**. It is lazy-loaded and only mounts after `load` + idle, and
never under reduced motion.

> Measured caveat: Lighthouse attributes ~1 s of bootup to `HeroScene.js`, but
> an A/B with the canvas fully disabled scored identically. It is **not** the
> perf bottleneck — the bottleneck is React rendering the full page. Don't spend
> effort optimising the canvas expecting a Lighthouse gain.

---

## 8. Accessibility

Baked in, and verified (§12):

- `prefers-reduced-motion` honoured globally (durations → 1ms in `tokens.css`)
  **and** per-component (canvas skipped, magnetic/tilt disabled, reveals ship
  visible).
- Skip link (`#main`), visible `:focus-visible` brass rings, `:focus:not(
  :focus-visible)` suppressed for mouse.
- Semantic landmarks (`header`/`main`/`footer`/`nav`), exactly one `<h1>` per
  route, no heading-level skips.
- Scroll-spy sets `aria-current` on the active nav link; capability orbits are a
  real `role="tablist"`.
- Contact form: `aria-invalid` + `aria-describedby` wire each error to its
  field; errors use `role="alert"`.
- Contrast is measured, not eyeballed — `--color-text-3` was retuned to
  `#85837C` to clear AA (5.3:1 on page, 5.0:1 on cards). All roles ≥ AA.

Lighthouse accessibility: **100** on both desktop and mobile.

---

## 9. SEO

- **Per-route metadata** via React 19 native document metadata in
  `components/SEO.jsx`: title, description, canonical, robots, and JSON-LD
  (`@graph` with Person + per-page CreativeWork/BreadcrumbList/WebSite).
- **Social tags are static in `index.html`.** Non-JS scrapers (X, LinkedIn,
  Slack, WhatsApp) never run React, so og:/twitter: tags live in the served
  HTML. This fixed a live bug where previews were always blank. Consequence:
  social previews are the *same* for every route — a client-rendered SPA can't
  produce per-route previews without prerendering.
- **Static/runtime title dedup:** `index.html` ships a `<title>` +
  `<meta description>` tagged `data-static-meta` so scrapers get *something*;
  `SEO.jsx` removes that pair on mount so the rendered DOM has exactly one of
  each. If you edit the static tags, keep the `data-static-meta` attribute.
- **Unknown routes** (`*` and invalid project ids) render `noindex` with the
  canonical pointed home — no mistyped URL becomes an indexable duplicate.
- **Sitemap** is generated at build time by a small Vite plugin in
  `vite.config.js`, iterating the same `portfolio.js` — routes can't drift out
  of it. Output: `dist/sitemap.xml`. `robots.txt` points at it.
- **OG image** `public/og.png` (1200×630) is generated by
  `scripts/make-og.mjs` (`npm run og`). Regenerate it when the hero headline or
  role copy changes.

---

## 10. Things tried and deliberately reverted

- **`content-visibility: auto` on sections** — a skipped subtree isn't rendered,
  so the reveal IntersectionObserver never fired inside it and reveals stayed
  invisible after a fast scroll. No measurable perf win, real correctness cost.
  Do not re-add without solving the observer interaction.
- **`overflow-x: hidden` on `body`** (inherited from the old build) — it
  promotes `body` to the scroll container, silently breaking `window.scroll`,
  scroll-progress math, and every viewport-measured IntersectionObserver. Now
  `overflow-x: clip`. **Do not change this back.**
- **`manualChunks` in the Vite config** — rolldown (Vite 8) requires a function,
  not an object; route-level `lazy()` already produces the meaningful splits, so
  it was dropped rather than ported.

---

## 11. Known issues, judgement calls, and TODOs

Ranked. The first three are the ones a reviewer should consciously accept or
reject.

1. **Generated schematics instead of real screenshots.** No project screenshots
   exist in the repo. `ProjectSignature.jsx` renders a *deterministic* node
   graph seeded from `project.id` (stable per project, distinct across
   projects) rather than inventing fake mockups. Real screenshots would be
   strictly better — this is the single biggest content gap. Drop them into
   `public/` and swap the `<ProjectSignature>` usages in `sections/Work.jsx` and
   `pages/CaseStudy.jsx`.

2. **Mobile Lighthouse is 86, not 95+.** Bounded by React hydrating the full
   page under 4× CPU throttle. All content ships in the initial render on
   purpose — deferring below-fold sections would lift the score but risks them
   not being indexed on a client-rendered site. The honest fix is prerendering
   (e.g. `vite-plugin-ssg` or moving to a framework with SSG). Desktop is 100.

3. **Case-study GitHub links point at the profile,** not per-project repos —
   there are no per-repo URLs in `portfolio.js`. Add a `repoUrl` field per
   project and wire it in `pages/CaseStudy.jsx` if you want direct links.

4. **`SITE` constant is hard-coded** to `https://ckpr.netlify.app` in both
   `vite.config.js` and `components/SEO.jsx`. If the domain changes, update both
   (plus `public/robots.txt`).

5. **Contact form is `mailto:`-based** — it opens the visitor's mail client, it
   does not send. Intentional (no backend), but if you want real submissions,
   wire a form endpoint (Netlify Forms, Formspree) in `pages/Contact.jsx`
   `onSubmit`.

6. **Lab page uses the unauthenticated GitHub API** (60 req/hour), cached to
   `sessionStorage` for 30 min with an explicit rate-limit error state. Fine for
   a personal site; if it ever gets real traffic it'll hit the limit.

7. **Sibling-repo edit:** `D:\Ck\Programming\bedroom-ai\.claude\launch.json` had
   its `portfolio` entry's port changed 5173 → 5199 so the preview tooling
   could run both projects. Not part of this repo; noted so it isn't a mystery.

Nothing is left in a broken or half-finished state — the above are scope
decisions and enhancements, not bugs.

---

## 12. Verification performed

All via headless Chromium against `npm run preview` (production build):

- **Lighthouse 12, median of 5:** desktop 100/100/100/100 (FCP 0.5s, LCP 0.6s,
  CLS 0); mobile 86/100/100/100 (FCP 1.9s, LCP 2.6s, TBT ~370ms, CLS 0).
- **7 routes:** exactly one `<h1>` and one `<title>` each; correct
  canonical/robots/JSON-LD including invalid project ids.
- **Reveals:** reach full opacity at fast scroll, slow scroll, and on a
  `#hash` deep link past them (0 stuck).
- **Counters:** animate correctly on progressive scroll, instant jump-past, and
  deep link.
- **No horizontal overflow** at 320 / 375 / 768 / 1024 / 1440 / 2560 px.
- **Reduced motion:** canvas skipped, all content visible, no animation.
- **Zero console errors, zero page errors** across all routes.
- **`npm run lint` clean, `npm run build` clean.**

---

## 13. Commits on the branch

```
perf: drop three runtime dependencies, self-host fonts
fix: close counter deep-link gap, noindex unknown routes, rewrite README
fix: correctness and accessibility pass over the redesign
refactor: rebuild portfolio on the "Instrument" design system
```

Each commit body carries the detailed reasoning for its changes; `git log` on
the branch is the fine-grained companion to this document.
