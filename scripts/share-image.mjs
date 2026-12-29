// Draws public/share.png, the picture people see when they share a link to these docs.
// Run `node scripts/share-image.mjs` after changing the words or colors here.
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const font = async (/** @type {string} */ file) => `url(data:font/woff2;base64,${(await readFile(`public/fonts/${file}`)).toString('base64')})`;
const wordmark = await readFile('src/assets/okthink-wordmark.svg', 'utf8');
const stripes = ['#20d8ff', '#3054f6', '#4133e9', '#8a18eb', '#f72baa', '#ff6768', '#ffd846'];
const html = `<!doctype html><style>
  @font-face { font-family: Fredoka; src: ${await font('fredoka/Fredoka-latin-var.woff2')}; font-weight: 300 700; }
  @font-face { font-family: Rubik; src: ${await font('rubik/Rubik-latin-var.woff2')}; font-weight: 300 900; }
  body { margin: 0; width: 1200px; height: 630px; overflow: hidden; position: relative; background: #141130; color: #fbfaff; }
  .stripes { position: absolute; left: -100px; top: 452px; width: 1400px; transform: rotate(-11deg); }
  .stripes i { display: block; height: 26px; margin-top: -0.5px; }
  main { position: absolute; left: 80px; top: 72px; }
  svg { width: 210px; display: block; }
  h1 { font: 600 104px/1 Fredoka; margin: 52px 0 22px; letter-spacing: -0.01em; }
  p { font: 400 38px/1.35 Rubik; margin: 0; color: #d9d4f5; }
</style><main>${wordmark}<h1>Firehose docs</h1><p>Run Claude Code and Codex agents,<br>and review their work.</p></main>
<div class="stripes">${stripes.map((color) => `<i style="background:${color}"></i>`).join('')}</div>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/share.png' });
await browser.close();
