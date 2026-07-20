import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { portfolioData } from './src/data/portfolio.js'

const SITE = 'https://ckpr.netlify.app'

/** Routes are data-driven, so generate the sitemap from the same source the router uses. */
function sitemap() {
  return {
    name: 'sitemap',
    apply: 'build',
    closeBundle() {
      const routes = [
        { path: '/', priority: '1.0' },
        { path: '/work', priority: '0.9' },
        { path: '/contact', priority: '0.7' },
        { path: '/experiments', priority: '0.6' },
        ...portfolioData.projects.map((p) => ({ path: `/work/${p.id}`, priority: '0.8' })),
      ]
      const today = new Date().toISOString().slice(0, 10)
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) =>
      `  <url><loc>${SITE}${r.path}</loc><lastmod>${today}</lastmod><priority>${r.priority}</priority></url>`,
  )
  .join('\n')}
</urlset>
`
      writeFileSync(resolve('dist/sitemap.xml'), xml)
    },
  }
}

export default defineConfig({
  plugins: [react(), sitemap()],
  server: { port: 5199, strictPort: true },
  build: {
    cssCodeSplit: false,
  },
})
