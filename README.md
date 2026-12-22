# Chaitanya Portfolio

Personal portfolio website built with React, Vite, animated sections, custom styling, and project-focused storytelling. The site is designed to present experience, experiments, contact information, and selected technical work in a polished single-page experience with additional routed pages.

## Highlights

- React + Vite application with modern routing.
- Animated hero and sections using Framer Motion.
- Three.js-powered visual hero scene.
- SEO component powered by `react-helmet-async`.
- Responsive layout with custom CSS and Tailwind tooling.
- Dedicated pages for home, experiments, and contact.

## Tech Stack

| Area | Tools |
|---|---|
| Frontend | React, Vite |
| Routing | React Router |
| Animation | Framer Motion |
| 3D | Three.js |
| Styling | CSS, Tailwind CSS tooling |
| SEO | react-helmet-async |
| Quality | ESLint |

## Repository Structure

```text
portfolio/
|-- public/
|-- src/
|   |-- assets/
|   |-- components/
|   |-- data/
|   |-- pages/
|   |-- styles/
|   |-- App.jsx
|   |-- main.jsx
|-- package.json
|-- vite.config.js
```

## Local Development

```bash
git clone https://github.com/CHAITANYA-2002/portfolio.git
cd portfolio
npm install
npm run dev
```

Open the local Vite URL shown in the terminal, usually `http://localhost:5173`.

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server (proxies `/api` to the Worker on port 8787). |
| `npm run dev:worker` | Run the Cloudflare Worker locally (serves `dist/` and `/api/contact`). |
| `npm run build` | Production build, then `scripts/prerender.mjs` writes one HTML file per route, `404.html` and `sitemap.xml`. |
| `npm run deploy` | Build and deploy the Worker with Wrangler. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint checks. |

## Contact form

The form (home page `#contact` and `/contact`) posts to `POST /api/contact` in the Worker
(`worker/contact.js`). The Worker checks the origin, validates the fields with the same rules as
the browser (`shared/contactRules.js`), drops honeypot submissions, limits each IP to 3 messages a
minute, then relays the message to the CubicTech inbox (Cubic OS), so both sites share one lead list.

| Setting | Where | Purpose |
|---|---|---|
| `CONTACT_FORWARD_URL` | `wrangler.jsonc` → `vars` | Inbox endpoint. Defaults to `https://cubictech.chaitanyakhurana.com/api/contact`. |
| `CONTACT_LIMITER` | `wrangler.jsonc` → `ratelimits` | Per-IP rate limit (3 per 60 s). Created by Cloudflare on deploy. |

No secrets are needed. For local testing, copy `.dev.vars.example` to `.dev.vars` so submissions go
to a local endpoint instead of the real inbox.

## SEO

Route titles, descriptions, canonical URLs, share cards and JSON-LD live in `src/seo/routeMeta.js`.
The app renders them at runtime (`src/components/SEO.jsx`) and the build writes the same tags, plus a
plain-text snapshot of each page, into static HTML for crawlers that don't run JavaScript. Unknown
addresses return `404.html` with a real 404 status.

## Portfolio Focus

This site is intended to be the front door for my work: clear project summaries, technical credibility, responsive presentation, and direct contact paths.
