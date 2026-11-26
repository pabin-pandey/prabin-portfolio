/**
 * Generates favicon/app icons and the Open Graph share image from HTML
 * templates using the site's own fonts. Run: npm run assets
 * Requires Playwright (preinstalled in many CI images; else `npx playwright install chromium`).
 */
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Resolve Playwright via CommonJS so a globally installed copy (NODE_PATH) also works.
const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const font = (f) => `data:font/woff2;base64,${readFileSync(path.join(root, 'app/fonts', f)).toString('base64')}`;
const fontCss = `
@font-face{font-family:Serif;src:url(${font('SourceSerif4-Variable.woff2')}) format('woff2');font-weight:200 900}
@font-face{font-family:Sans;src:url(${font('IBMPlexSans-400.woff2')}) format('woff2');font-weight:400}
@font-face{font-family:Sans;src:url(${font('IBMPlexSans-500.woff2')}) format('woff2');font-weight:500}
@font-face{font-family:Mono;src:url(${font('IBMPlexMono-400.woff2')}) format('woff2')}
*{margin:0;box-sizing:border-box}`;

const icon = (size) => `<html><head><style>${fontCss}
body{width:${size}px;height:${size}px;background:#0f1b2d;display:grid;place-items:center}
.f{position:absolute;inset:${size * 0.08}px;border:${Math.max(1, size / 48)}px solid #c9a866}
.t{font-family:Serif;font-weight:650;color:#f6f4ef;font-size:${size * 0.44}px;letter-spacing:.02em;line-height:1}
</style></head><body><div class="f"></div><div class="t">PP</div></body></html>`;

const og = `<html><head><style>${fontCss}
body{width:1200px;height:630px;background:#f6f4ef;color:#0f1b2d;font-family:Sans;padding:72px 84px;display:flex;flex-direction:column;position:relative}
.top{display:flex;align-items:center;gap:18px;font-size:22px;letter-spacing:.16em;text-transform:uppercase;color:#5a6372}
.mark{width:54px;height:54px;border:1.5px solid #0f1b2d;display:grid;place-items:center;font-family:Serif;font-weight:600;font-size:22px;letter-spacing:.02em;color:#0f1b2d}
h1{font-family:Serif;font-weight:500;font-size:104px;letter-spacing:-.02em;line-height:1;margin-top:70px}
p{font-family:Serif;font-size:38px;color:#374255;margin-top:22px;max-width:960px;line-height:1.25}
.facts{margin-top:auto;display:flex;border-top:2px solid #0f1b2d}
.facts div{flex:1;padding:22px 24px 0 0;font-size:21px;color:#5a6372}
.facts div+div{border-left:1px solid #dcd7cb;padding-left:24px}
.facts b{display:block;font-family:Serif;font-weight:500;font-size:34px;color:#0f1b2d;margin-bottom:4px}
.rule{position:absolute;right:0;top:0;width:14px;height:100%;background:#0f1b2d}
</style></head><body><div class="rule"></div>
<div class="top"><div class="mark">PP</div>prabinpandey.com</div>
<h1>Prabin Pandey</h1>
<p>Financial analysis · Investment research · Finance automation</p>
<div class="facts">
<div><b>3.98 GPA</b>MS Financial Analysis · Temple</div>
<div><b>CFA Level I</b>Passed · Level II candidate</div>
<div><b>Python · SQL · VBA</b>Automation for finance operations</div>
</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
async function shot(html, w, h, out) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, 'public', out), clip: { x: 0, y: 0, width: w, height: h } });
  console.log('wrote public/' + out);
}
await shot(og, 1200, 630, 'og/default.png');
for (const [s, f] of [[180, 'apple-touch-icon.png'], [192, 'icon-192.png'], [512, 'icon-512.png'], [32, 'favicon-32.png'], [16, 'favicon-16.png']]) {
  await shot(icon(s), s, s, f);
}
await browser.close();

// Pack 16px + 32px PNGs into a multi-size favicon.ico (PNG-in-ICO).
const pngs = [16, 32].map((s) => readFileSync(path.join(root, 'public', `favicon-${s}.png`)));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
let offset = 6 + 16 * pngs.length;
const dir = pngs.map((buf, i) => {
  const e = Buffer.alloc(16); const s = [16, 32][i];
  e.writeUInt8(s, 0); e.writeUInt8(s, 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
  offset += buf.length; return e;
});
writeFileSync(path.join(root, 'public/favicon.ico'), Buffer.concat([header, ...dir, ...pngs]));
console.log('wrote public/favicon.ico');
