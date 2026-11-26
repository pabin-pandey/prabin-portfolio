# prabinpandey.com — redesign report

_Prepared 26 November 2026._

## 1. Audit of the previous site

**Stack:** Next.js 14 (App Router) with Tailwind, hosted on Vercel (project `prabin-portfolio`, GitHub repo
`pabin-pandey/prabin-portfolio`). The audit covered both the live site (every page crawled, JavaScript bundles
decoded) and the repository source. The previous version is preserved in git history and on the branch
`backup/legacy-v1`.

| Area | Finding |
| --- | --- |
| Content | Out of date: “Seeking Summer 2026 opportunities”, “Expected May 2026”, no Flagship role. Typewriter headline frozen mid-word (“AI-Augmente”). |
| Accuracy | Résumé vs. site conflicts (Global IME dates 2023 vs 2024; covenant-model year 2024 vs 2025; Monte Carlo listed as done on the résumé but as a “next improvement” on the site). Binomial error reduction stated as 72%; the notebook gives ~77%. AAPL implied-vol term stated as ~52 days; the notebook uses 6 months. BMC page credited Silver Lake with a take-private, which is incorrect. Code previews did not match the real notebooks. |
| Credibility | Self-rated skill bars (Excel 95%, Python 85%…), “CFA Candidate Designation” wording, “20+ projects / 10+ tools” vanity counters, heavy “AI-augmented” positioning. |
| Design | Generic dark purple-gradient template, glowing cards, marquee ticker; finance credentials buried. |
| SEO | Good basics (titles, descriptions, sitemap). Missing: favicon (404 on every page), social-share image, canonical tags, unique titles on project pages (all reused the homepage title), structured data beyond basics. |
| Accessibility | Lighthouse 83 on the homepage: unnamed buttons/links, low contrast. |
| Performance | Already good (Lighthouse 95–100), ~190–210 KB JS per page. |
| Links | Two different LinkedIn URLs in use; Streamlit app (public) sleeps when idle, so visitors first see a “wake up” screen. |
| Excel case studies | Checked against the actual workbooks in `public/excel-models/`: several descriptions did not match the files. “BMC Software” is actually *Benefits Management Company, Inc.* (a FIN 5637 case); “Altman Z-Score screening” is actually performance ratios and factor z-scores; the “IPO valuation” is a market-multiple valuation of *Family Markets, Inc.* with no DCF, dilution or cap table; the PE exit model exits in years 4–6 at 8x–11x (not 3–5 at 6x–10x, no strategic/SBO/IPO routes, no 3.2x MOIC); the LBO has no mezzanine; the intangibles model is relief-from-royalty only (no MPEEM). |
| Repository hygiene | An unauthenticated `POST /api/save-image` route that writes files to disk was deployed (removed). Two `.docx` résumés were publicly downloadable (removed; the old `.docx` URL now redirects to the new PDF). Six “notebook-html” folders were labelled as ML projects (LSTM, XGBoost…) but contained copies of the FIN 5615 option-pricing notebooks (removed). Unused files: `server.log`, `preview-proxy.js`, a Tailwind config in two formats, a test image. |

## 2. What changed

**New information architecture** — Home · About · Experience · Research · Projects (19 case studies) · Education ·
Skills · Résumé · Contact · Writing · 404.

**Positioning** — “Finance professional combining rigorous analysis, programming and practical operating
experience,” with the four strengths (financial analysis, technology & automation, investment knowledge, business
impact) as the homepage spine. The Flagship role is presented as a deliberate foundation, not the destination.
BlackRock is intentionally not named anywhere — naming a target employer on a public site tends to read as
job-seeking; the ambition is expressed as institutional investment management.

**Flagship Financial Group** — exactly four achievement statements; the 500 hours is labelled an internal
estimate everywhere; a status table separates the 3 completed automations from the 4 in development. No account
numbers (e.g. the JE and GL identifiers), names, systems layouts, approval chains or bank procedures appear.

**Projects** — all seven Excel case studies were rewritten from the workbooks themselves, with figures verified
cell by cell (e.g. PE exit gross IRR 18.2%–35.8%; trade name fair value $51.0M; SPY at-the-money IV ≈19.4% vs
69% at the $240 put), and each now offers the `.xlsx` download. Three were renamed to match their content, with
301 redirects from the old URLs. Every case study follows Objective → Business problem → Methodology → Data & assumptions →
Analysis → Results → Limitations → Key findings. Python results were verified against the original notebooks;
code snippets are now taken from those notebooks. Coursework is labelled as coursework. The two near-identical
Black-Scholes projects were merged; the hypothesis-testing exercise (non-finance data) was retired. Every old URL
301-redirects to its new home.

**Design** — ivory paper, navy ink, one brass accent reserved for honors; Source Serif 4 for display, IBM Plex
Sans for reading, IBM Plex Mono for figures; ruled “ledger” layouts instead of decorative cards; automatic dark
mode; no gradients or gratuitous motion. One authentic chart: the fan of 1,000 simulated price paths, regenerated
from your Monte Carlo notebook with the same seed (it reproduces the notebook’s 0.64% return and $0.0501 call
price exactly), with hover values and a data table.

**CFA** — “Passed Level I of the CFA Program” and “Level II Candidate in the CFA Program,” with the CFA Institute
trademark notice and a “not a charterholder” statement. No CFA Institute logo. The May 2027 exam window is
hidden by default (CFA Institute’s Standards of Practice discourage citing expected completion dates) and can
be switched on in `content/site.ts`.

**Institution branding** — Temple and Tribhuvan logos were not used: university marks are trademarks whose use by
individuals on personal sites generally requires permission. Names are set typographically instead.

**Résumé** — new one-page PDF generated from `content/resume.json` (the same source as the web résumé), classic
banking format, ATS-friendly. The old URL `/resume/Prabin_Pandey_Resume_2026.pdf` still works and serves the
new file.

## 3. Technical, SEO, accessibility & security

* Next.js 16 + TypeScript, static export (35 HTML pages); 3 runtime dependencies; fonts self-hosted.
* Per-page titles, descriptions and canonical URLs; Open Graph/Twitter image (1200×630); XML sitemap; robots.txt;
  web manifest; favicon set.
* JSON-LD: `Person` (alumniOf, credentials, awards, sameAs), `WebSite`, `BreadcrumbList` on inner pages,
  `BlogPosting` for the article.
* Semantic landmarks, skip link, one `<h1>` per page, no skipped heading levels, visible focus states,
  44px tap targets, reduced-motion support, labelled form with inline validation and focus management.
* Security headers (CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP) via `vercel.json`
  and `public/_headers`. The Tableau embed only loads on click.
* Analytics and Search Console verification are ready but off until you set `NEXT_PUBLIC_GA_MEASUREMENT_ID` /
  `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.

## 4. Test results

**Responsive (scripts/test-site.mjs):** 30 pages × 6 viewports (320, 390, 768, 1024, 1440, 2560 px) — no
horizontal overflow, no text under 11px, valid headings, alt text, JSON-LD, unique titles/descriptions, no console
errors, 41 internal links/assets all return 200, mobile menu (open, Escape, close on navigate), contact-form
validation, and résumé-vs-site fact consistency. **All checks pass.**

**Lighthouse (local static build, simulated mobile unless noted):**

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Home | 99 | 100 | 100 | 100 | 0.8 s | 0 |
| Home (desktop) | 100 | 100 | 100 | 100 | 0.2 s | 0 |
| Research | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| Projects | 100 | 100 | 100 | 100 | 0.8 s | 0 |
| Case study (CRR) | 100 | 100 | 100 | 100 | 0.8 s | 0 |
| Contact | 100 | 100 | 100 | 100 | 0.8 s | 0 |
| _Old home (for comparison)_ | _95_ | _83_ | _96_ | _100_ | _2.0 s_ | _0_ |

Tested in Chromium. Firefox and Safari were not run; the CSS used (grid, `color-mix`, `clamp`, `text-wrap`) is
supported in current versions of both, and `text-wrap` degrades gracefully.

## 5. Deployment status

* The new site is pushed to branch `redesign-2026` of `pabin-pandey/prabin-portfolio`. Vercel built it successfully:
  `https://prabin-portfolio-git-redesign-2026-pabin-pandeys-projects.vercel.app` (sign in to Vercel to view).
  Production (`main`) is unchanged until you merge.
* An earlier preview was also deployed to a **new, separate** Vercel project (delete it once you have merged):
  `https://prabinpandey-redesign-preview.vercel.app` (protected by Vercel login, not indexed).
  The live project `prabin-portfolio` and www.prabinpandey.com were not modified.
* To go live: open the branch preview, then merge `redesign-2026` into `main` (or open and merge a pull request).
  `vercel.json` sets the framework to Next.js, so the live project’s settings do not need to change. To roll back,
  redeploy the previous production deployment in Vercel or revert the merge — branch `backup/legacy-v1` holds the old site.

## 6. Domain findings

| Question | Answer |
| --- | --- |
| Is prabin.com available? | **No.** Registered since 8 Dec 2005 (registrar Tucows), renewed — last updated 9 Nov 2026, expires 8 Dec 2027 — with transfer and update locks. Nameservers `ns1/ns2.newdomllc.com` (third-party, not Vercel). |
| Can it be obtained free? | **No legitimate way.** It belongs to someone else. Free hosting subdomains (e.g. `*.vercel.app`) are not ownership of a .com. |
| Ways to acquire it | Contact the owner via the registrar’s WHOIS contact/relay form, use a broker (e.g. GoDaddy Domain Broker, fee-based), or place a backorder in case it lapses (unlikely — it is actively renewed). A short first-name .com held since 2005 typically sells in the four-figure range or above; any price would be negotiated. |
| Note | prabin.com is attached to a Vercel project named `prabin` in your account. Attaching a domain in Vercel does not confer ownership, and its DNS does not point to Vercel, so it cannot serve your site. I recommend removing it from that project (not done — your call). |
| Registration / renewal cost | Verisign raised the .com wholesale fee from $10.26 to $10.97 on 1 Nov 2026. Retail: roughly $10.97–$11 at at-cost registrars (Cloudflare), typically ~$13–$20/yr elsewhere. |
| prabin.com vs prabinpandey.com | prabin.com is shorter but unavailable and costly. prabinpandey.com is owned (Namecheap, on Vercel DNS), unambiguous for name searches, and already indexed. **It expires 24 Feb 2027 — turn on auto-renew.** |
| Short alternatives | **prabin.net is unregistered right now** (verified via the .net registry). Also worth checking: prabin.dev, prabin.io, prabin.co, prabin.me. A short domain can 301-redirect to prabinpandey.com, or become primary with prabinpandey.com redirecting to it. |
| Free hosting | Yes — Vercel Hobby (current), Cloudflare Pages, Netlify and GitHub Pages all host this static site free. Vercel and Cloudflare support the headers and redirects; GitHub Pages does not. |

## 7. Items for you to verify

1. **Global IME Bank dates** — old résumé: Mar–May 2023; old site: Mar–May 2024. Site now uses 2023.
2. **Temple Ambler IT Consultant end date** — listed as “January 2025 – 2026”; confirm the month.
3. **PE covenant model** — the old résumé said Monte Carlo simulations were run; the case study listed them as a
   future improvement. Monte Carlo was removed from both; restore it if it was done.
4. **Power BI “60% reporting time saved”** — removed as unverifiable; restore if you have a basis for it.
5. **Figures I could not check against a source file:** the PE covenant model (Pharma Brands: $1B dividend,
   $3.25B revenue, $763M revolver), the Amazon DCF (not in the repo — I removed the unverifiable growth-rate
   assumptions from its write-up), and the R results (CAPM β 0.6487, AR(1) φ 0.6588). Everything else was verified
   against notebooks or workbooks.
6. **Email** — `prabin.pandey@temple.edu` is the only published address. If alumni email may lapse, switch to a
   personal or custom-domain address in `content/site.ts` and `content/resume.json`.
7. **Phone number** — kept on the PDF résumé (it was already there) but not on web pages.
8. **Streamlit app** — it is public but sleeps after inactivity (I woke it on 26 Nov). Visitors may see a short
   wake-up screen. Also, its risk-profile panel labels 49.7% annualized volatility as “(Low)” — worth fixing in
   the `portfolio-analytics-dashboard` repo.
9. **GitHub profile bio** says “Open to Finance/FinTech roles” — consider aligning it with the new positioning.
10. **Vercel account** — enable two-factor authentication; delete the temporary Vercel token after deployment.
