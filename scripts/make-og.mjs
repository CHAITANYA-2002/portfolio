/**
 * Renders public/og.png (1200x630) from an inline template.
 *
 * Social platforms don't render SVG og:image, so this has to be raster. Run
 * it with `npm run og` whenever the headline or role copy changes.
 */
import { chromium } from 'playwright';
import { portfolioData } from '../src/data/portfolio.js';

const html = `<!doctype html>
<html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body {
    width:1200px; height:630px; background:#08080B; color:#F4F3F0;
    font-family:'Inter',sans-serif; position:relative; overflow:hidden;
    display:flex; flex-direction:column; justify-content:space-between;
    padding:72px 80px;
  }
  .glow { position:absolute; inset:0;
    background:radial-gradient(60% 70% at 78% 40%, rgba(199,178,122,0.16), transparent 70%); }
  .mono { font-family:'JetBrains Mono',monospace; font-size:15px; letter-spacing:0.2em;
    text-transform:uppercase; color:#6E6C67; position:relative; }
  .brass { color:#C7B27A; }
  h1 { font-family:'Fraunces',serif; font-variation-settings:'opsz' 144; font-size:84px; line-height:1.0;
    letter-spacing:-0.02em; font-weight:600; position:relative; max-width:20ch; }
  .it { font-style:italic; color:#C7B27A; }
  .row { display:flex; align-items:flex-end; justify-content:space-between;
    gap:40px; position:relative; }
  .role { font-size:20px; color:#A8A6A0; max-width:52ch; line-height:1.5; }
  .rule { height:1px; background:rgba(255,255,255,0.08); position:relative; margin:36px 0; }
  .rule::before { content:''; position:absolute; left:0; top:0; width:88px; height:1px; background:#C7B27A; }
  .tags { display:flex; gap:10px; }
  .tag { font-family:'JetBrains Mono',monospace; font-size:13px; color:#A8A6A0;
    border:1px solid rgba(255,255,255,0.1); border-radius:6px; padding:6px 12px; }
</style></head>
<body>
  <div class="glow"></div>

  <div class="mono">Chaitanya<span class="brass">.</span></div>

  <div>
    <h1>I ship AI products <span class="it">that move</span> a number.</h1>
    <div class="rule"></div>
    <div class="row">
      <p class="role">${portfolioData.name} — ${portfolioData.role}</p>
      <div class="tags">
        <span class="tag">RAG</span>
        <span class="tag">FinTech</span>
        <span class="tag">Edge AI</span>
        <span class="tag">BI</span>
      </div>
    </div>
  </div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og.png' });
await browser.close();
console.log('Wrote public/og.png');
