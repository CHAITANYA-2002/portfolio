// Runs after `vite build`. Writes one static HTML file per route with that route's title,
// description, canonical URL, share cards, JSON-LD and a plain-text snapshot of the page,
// so crawlers and link previews that don't run JavaScript still get real content.
// Cloudflare serves /work/packgrid from dist/work/packgrid.html without a redirect.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROUTES, SITE_NAME, SITE_URL, canonicalFor, getRouteMeta } from '../src/seo/routeMeta.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const HERO_PRELOAD = /\s*<link rel="preload" as="image" href="\/shots\/aria-frontdesk\.jpg"[^>]*>/;
const EXTRA_SITEMAP_PATHS = ['/briefcase/'];

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// JSON inside <script> must not be able to close the tag.
const safeJson = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

const tag = (name, attrs) =>
  `<${name} ${Object.entries(attrs)
    .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
    .join(' ')} data-seo>`;

const headFor = (meta) => {
  const canonical = canonicalFor(meta);
  const { image } = meta;
  const lines = [
    `<title data-seo>${escapeHtml(meta.title)}</title>`,
    tag('meta', { name: 'description', content: meta.description }),
    tag('meta', { name: 'robots', content: meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' }),
    tag('link', { rel: 'canonical', href: canonical }),
    tag('meta', { property: 'og:type', content: meta.type }),
    tag('meta', { property: 'og:site_name', content: SITE_NAME }),
    tag('meta', { property: 'og:locale', content: 'en_IN' }),
    tag('meta', { property: 'og:url', content: canonical }),
    tag('meta', { property: 'og:title', content: meta.title }),
    tag('meta', { property: 'og:description', content: meta.description }),
    tag('meta', { property: 'og:image', content: image.url }),
    tag('meta', { property: 'og:image:alt', content: image.alt }),
    ...(image.width ? [tag('meta', { property: 'og:image:width', content: image.width })] : []),
    ...(image.height ? [tag('meta', { property: 'og:image:height', content: image.height })] : []),
    tag('meta', { name: 'twitter:card', content: 'summary_large_image' }),
    tag('meta', { name: 'twitter:title', content: meta.title }),
    tag('meta', { name: 'twitter:description', content: meta.description }),
    tag('meta', { name: 'twitter:image', content: image.url }),
    tag('meta', { name: 'twitter:image:alt', content: image.alt }),
    `<script type="application/ld+json" data-seo>${safeJson(meta.jsonLd)}</script>`,
  ];
  return lines.map((line) => `    ${line}`).join('\n');
};

const linkFor = ([label, href]) => {
  const external = href.startsWith('http');
  return `<li><a href="${escapeHtml(href)}"${external ? ' rel="noreferrer"' : ''}>${escapeHtml(label)}</a></li>`;
};

const bodyFor = (meta) => {
  const { snapshot } = meta;
  const paragraphs = snapshot.paragraphs.map((text) => `<p>${escapeHtml(text)}</p>`).join('');
  const list = snapshot.list?.length ? `<ul>${snapshot.list.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : '';
  const links = snapshot.links?.length ? `<ul>${snapshot.links.map(linkFor).join('')}</ul>` : '';
  const nav = `<nav aria-label="Site"><a href="/">Home</a> · <a href="/#projects">Projects</a> · <a href="/experiments">Experiments</a> · <a href="/contact">Contact</a></nav>`;
  return `<div class="seo-snapshot" style="max-width:720px;margin:0 auto;padding:96px 22px;color:#f5f5f7;font-family:system-ui,sans-serif;line-height:1.5">${nav}<h1>${escapeHtml(snapshot.heading)}</h1>${paragraphs}${list}${links}</div>`;
};

const fileFor = (path) => (path === '/' ? join(DIST, 'index.html') : join(DIST, `${path.slice(1)}.html`));

const render = (template, path) => {
  const meta = getRouteMeta(path);
  const withHead = template.replace(/<!--seo-head[\s\S]*?-->/, headFor(meta).trimStart());
  const withBody = withHead.replace('<!--seo-body-->', bodyFor(meta));
  return path === '/' ? withBody : withBody.replace(HERO_PRELOAD, '');
};

const sitemap = (today) => {
  const urls = [...ROUTES, ...EXTRA_SITEMAP_PATHS].map((path) => {
    const loc = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
    const priority = path === '/' ? '1.0' : path.startsWith('/work/') ? '0.8' : '0.6';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
};

const main = async () => {
  const template = await readFile(join(DIST, 'index.html'), 'utf8');
  if (!template.includes('<!--seo-body-->')) throw new Error('dist/index.html has no <!--seo-body--> marker; was it already prerendered?');

  await Promise.all(
    ROUTES.map(async (path) => {
      const file = fileFor(path);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, render(template, path));
    }),
  );
  // Unknown addresses get this page with a real 404 status (wrangler.jsonc: not_found_handling).
  await writeFile(join(DIST, '404.html'), render(template, '/404').replace(HERO_PRELOAD, ''));
  await writeFile(join(DIST, 'sitemap.xml'), sitemap(new Date().toISOString().slice(0, 10)));
  process.stdout.write(`prerender: wrote ${ROUTES.length} pages and sitemap.xml\n`);
};

main().catch((error) => {
  process.stderr.write(`prerender failed: ${error.stack ?? error}\n`);
  process.exit(1);
});
