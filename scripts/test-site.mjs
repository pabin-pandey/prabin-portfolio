/**
 * End-to-end QA for the built site.
 *   1. npm run build
 *   2. npx serve@14.2.4 out -l 4321   (in another terminal)
 *   3. BASE=http://localhost:4321 npm run test:site
 *
 * Checks every URL in the sitemap at six viewports: horizontal overflow,
 * one <h1>, no skipped heading levels, unique titles/descriptions, canonical
 * + Open Graph tags, valid JSON-LD, image alt text, tap-target size on
 * mobile, console errors, and that every internal link and asset resolves.
 * Also cross-checks résumé facts against the site content.
 */
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const BASE = process.env.BASE || 'http://localhost:4321';
const SITE = 'https://www.prabinpandey.com';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VIEWPORTS = [
  [320, 640, 'small phone'],
  [390, 844, 'large phone'],
  [768, 1024, 'tablet'],
  [1024, 768, 'small laptop'],
  [1440, 900, 'desktop'],
  [2560, 1440, 'large display'],
];

const problems = [];
const fail = (where, msg) => problems.push(`${where}: ${msg}`);

// ---------- Content consistency ----------
const resume = JSON.parse(readFileSync(path.join(root, 'content/resume.json'), 'utf8'));
const exp = readFileSync(path.join(root, 'content/experience.ts'), 'utf8');
const edu = readFileSync(path.join(root, 'content/education.ts'), 'utf8');
const site = readFileSync(path.join(root, 'content/site.ts'), 'utf8');
const facts = [
  [resume.experience[0].date.startsWith('September 2026'), 'Flagship start date'],
  [exp.includes("start: 'September 2026'"), 'Flagship start date in experience.ts'],
  [resume.education[0].gpa.includes('3.98') && edu.includes("gpa: '3.98 / 4.00'"), 'Temple GPA'],
  [resume.education[1].gpa.includes('3.81') && edu.includes("gpa: '3.81 / 4.00'"), 'Tribhuvan GPA'],
  [resume.education[0].date === 'May 2026' && edu.includes("completed: 'May 2026'"), 'Temple completion'],
  [resume.education[1].date === 'December 2023' && edu.includes("completed: 'December 2023'"), 'Tribhuvan completion'],
  [resume.contact.email && site.includes(`email: '${resume.contact.email}'`), 'Email matches'],
  [!/charterholder/i.test(JSON.stringify(resume)), 'Résumé never claims charterholder'],
  [!/blackrock/i.test(JSON.stringify(resume) + exp + edu), 'No BlackRock claims'],
];
for (const [ok, label] of facts) if (!ok) fail('content', `inconsistent: ${label}`);

// ---------- Crawl ----------
const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, '') || '/');
const browser = await chromium.launch();
const titles = new Map();
const descs = new Map();
const links = new Set();

for (const [w, h, label] of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  for (const u of urls) {
    const res = await page.goto(BASE + u, { waitUntil: 'networkidle' });
    if (!res || res.status() !== 200) fail(u, `HTTP ${res && res.status()}`);
    const r = await page.evaluate(() => {
      const de = document.documentElement;
      const hs = [...document.querySelectorAll('main h1, main h2, main h3, main h4')].map((x) => +x.tagName[1]);
      let skip = null;
      for (let i = 1; i < hs.length; i++) if (hs[i] > hs[i - 1] + 1) skip = `h${hs[i - 1]}→h${hs[i]}`;
      const small = [...document.querySelectorAll('a, button, input, textarea, summary')]
        .filter((el) => {
          const b = el.getBoundingClientRect();
          if (!b.width || getComputedStyle(el).visibility === 'hidden') return false;
          const inline = el.tagName === 'A' && el.closest('p, li, dd, td, figcaption') && !el.classList.contains('btn');
          return !inline && (b.height < 24 || b.width < 24);
        })
        .map((el) => el.textContent.trim().slice(0, 30));
      const tiny = [...document.querySelectorAll('main *')].filter((el) => {
        const t = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
        return t && el.offsetParent && parseFloat(getComputedStyle(el).fontSize) < 11;
      }).length;
      const jsonld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
        try { JSON.parse(s.textContent); return true; } catch { return false; }
      });
      return {
        overflow: de.scrollWidth - de.clientWidth,
        h1: document.querySelectorAll('h1').length,
        skip,
        title: document.title,
        desc: document.querySelector('meta[name="description"]')?.content || '',
        canonical: document.querySelector('link[rel="canonical"]')?.href || '',
        og: !!document.querySelector('meta[property="og:image"]') && !!document.querySelector('meta[property="og:title"]'),
        noAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
        jsonldOk: jsonld.every(Boolean) && jsonld.length > 0,
        lang: de.lang,
        small,
        tiny,
        links: [...document.querySelectorAll('a[href], link[rel="icon"], link[rel="apple-touch-icon"], img[src]')].map(
          (a) => a.getAttribute('href') || a.getAttribute('src'),
        ),
      };
    });
    const where = `${u} @${w}px (${label})`;
    if (r.overflow > 0) fail(where, `horizontal overflow ${r.overflow}px`);
    if (r.h1 !== 1) fail(where, `${r.h1} <h1> elements`);
    if (r.skip) fail(where, `skipped heading level ${r.skip}`);
    if (r.noAlt) fail(where, `${r.noAlt} images without alt`);
    if (r.tiny) fail(where, `${r.tiny} text elements under 11px`);
    if (w <= 390 && r.small.length) fail(where, `tap targets under 24px: ${r.small.join(' | ')}`);
    if (w === 1440) {
      if (!r.canonical.startsWith(SITE) && u !== '/') fail(where, `bad canonical ${r.canonical}`);
      if (!r.og) fail(where, 'missing Open Graph tags');
      if (!r.jsonldOk) fail(where, 'missing/invalid JSON-LD');
      if (r.lang !== 'en') fail(where, 'missing lang');
      if (!r.desc || r.desc.length < 70 || r.desc.length > 320) fail(where, `description length ${r.desc.length}`);
      if (titles.has(r.title)) fail(where, `duplicate title with ${titles.get(r.title)}`);
      titles.set(r.title, u);
      if (descs.has(r.desc)) fail(where, `duplicate description with ${descs.get(r.desc)}`);
      descs.set(r.desc, u);
      r.links.forEach((l) => l && (l.startsWith('/') || l.startsWith(BASE)) && !l.startsWith('//') && links.add(l.replace(BASE, '').split('#')[0]));
    }
    if (errors.length) fail(where, `console errors: ${errors.splice(0).join(' | ').slice(0, 200)}`);
  }

  // Mobile menu behaviour
  if (w <= 768) {
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    const btn = page.locator('.menu-button');
    await btn.click();
    if ((await btn.getAttribute('aria-expanded')) !== 'true') fail(`menu @${w}`, 'aria-expanded not set');
    if (!(await page.locator('#mobile-nav').isVisible())) fail(`menu @${w}`, 'menu not visible');
    await page.keyboard.press('Escape');
    if (await page.locator('#mobile-nav').isVisible()) fail(`menu @${w}`, 'Escape does not close menu');
    await btn.click();
    await page.locator('#mobile-nav a', { hasText: 'Projects' }).click();
    await page.waitForURL('**/projects');
    if (await page.locator('#mobile-nav').isVisible()) fail(`menu @${w}`, 'menu stays open after navigation');
  }
  await ctx.close();
}

// Contact form validation
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
  await page.click('button[type="submit"]');
  const errs = await page.locator('.field__error').count();
  if (errs !== 3) fail('contact form', `expected 3 validation errors, got ${errs}`);
  if ((await page.evaluate(() => document.activeElement?.id)) !== 'name') fail('contact form', 'focus not moved to first invalid field');
  await page.fill('#name', 'Test Recruiter');
  await page.fill('#email', 'recruiter@example.com');
  await page.fill('#message', 'Hello Prabin, I would like to connect about a role.');
  let mailto = '';
  await page.route('**/*', (r) => r.continue());
  page.on('framenavigated', () => {});
  await page.evaluate(() => {
    Object.defineProperty(window, 'location', { configurable: true, value: { ...window.location } });
  }).catch(() => {});
  const hrefPromise = page.waitForEvent('request', { predicate: (r) => r.url().startsWith('mailto:'), timeout: 1500 }).catch(() => null);
  await page.click('button[type="submit"]');
  const req = await hrefPromise;
  mailto = req ? req.url() : await page.locator('.form__status').textContent();
  if ((await page.locator('.field__error').count()) !== 0) fail('contact form', 'valid input still shows errors');
  if (!mailto) fail('contact form', 'no mailto or status after valid submit');
  await ctx.close();
}
await browser.close();

// Internal links & assets
for (const l of links) {
  const res = await fetch(BASE + l, { redirect: 'manual' });
  if (res.status !== 200) fail('link', `${l} → HTTP ${res.status}`);
}

console.log(`Checked ${urls.length} pages × ${VIEWPORTS.length} viewports, ${links.size} internal links/assets, ${facts.length} content facts.`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):\n- ` + problems.join('\n- '));
  process.exit(1);
}
console.log('All checks passed.');
