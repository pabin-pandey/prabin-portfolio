# prabinpandey.com

Personal website of **Prabin Pandey** — financial analysis, investment research and finance automation.

Built with **Next.js 16 (App Router) + TypeScript**, exported as fully static HTML. No CSS framework, no UI
library, no tracking unless you switch it on. Fonts are self-hosted (Source Serif 4, IBM Plex Sans, IBM Plex Mono).

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in ./out
npm start            # serve ./out locally on :3000
```

## Where to edit content

All text lives in `content/` — pages read from these files, so you rarely need to touch components.

| File | What it controls |
| --- | --- |
| `content/site.ts` | Name, email, LinkedIn, GitHub, résumé path, CFA settings, nav |
| `content/experience.ts` | Flagship role, four achievements, automation initiatives (status), earlier roles |
| `content/education.ts` | Degrees, GPAs, honors, coursework, CFA wording, faculty quote |
| `content/projects.ts` | All projects and case studies (objective → findings), links, legacy URLs |
| `content/skills.ts` | Skill groups and the work that evidences each |
| `content/posts.ts` | Writing (blog) |
| `content/resume.json` | Résumé — used by both `/resume` and the PDF |

**Moving an automation initiative to “Completed”:** change its `status` in `content/experience.ts`.

**Adding a project:** add an object to `projects` in `content/projects.ts` (copy an existing one). It automatically
gets a page at `/projects/<slug>`, appears on `/projects`, and is added to the sitemap.

**Showing the CFA Level II exam window:** set `cfa.showLevelTwoExamWindow` to `true` in `content/site.ts`.
It is off by default because CFA Institute’s Standards of Practice discourage citing expected completion dates.

## Résumé PDF

```bash
npm run resume       # python3 scripts/build_resume.py  (needs: pip install reportlab pypdf)
```

Writes `public/resume/Prabin_Pandey_Resume.pdf` and a copy at the legacy URL
`/resume/Prabin_Pandey_Resume_2026.pdf` so links shared earlier keep working. The script fails if the résumé
spills onto a second page. Update `site.resume.updated` in `content/site.ts` when you change it.

## Icons and social image

```bash
npm run assets       # regenerates favicon.ico, icon PNGs and public/og/default.png (needs Playwright)
```

## Quality checks

```bash
npm run lint                         # TypeScript
npm run build && npm start &         # serve ./out on :3000
BASE=http://localhost:3000 npm run test:site
```

`test:site` loads every page in the sitemap at 320, 390, 768, 1024, 1440 and 2560 px and fails on horizontal
overflow, missing/duplicate titles and descriptions, heading-level skips, missing alt text, invalid JSON-LD,
small tap targets, console errors, broken internal links, mobile-menu regressions, contact-form validation, and
résumé facts that disagree with the site content.

## Deployment

The site is a static export, so any static host works.

### Vercel (current host)
1. Push this project to the GitHub repository connected to the Vercel project (or import it as a new project).
2. Vercel detects Next.js; the defaults are correct (`next build`, output handled automatically).
3. `vercel.json` provides security headers, clean URLs and 301 redirects from the old URLs
   (`/excel-projects/*`, `/r-projects/*`).
4. Optional environment variables (Project → Settings → Environment Variables):
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID` — enables Google Analytics 4 (nothing loads without it)
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Search Console HTML-tag verification token

   Vercel Web Analytics can also be switched on in the dashboard with no code change.

**Safe rollout:** push to a branch first. Vercel builds a preview URL for every branch; the live domain only
changes when the branch is merged into the production branch.

### Cloudflare Pages / Netlify
Build command `npm run build`, output directory `out`. `public/_redirects` and `public/_headers` carry the same
redirects and headers.

### GitHub Pages
Build with `npm run build` and publish `out/` (for example with `actions/upload-pages-artifact`). GitHub Pages
does not support custom headers or server redirects; the old URLs will 404 there.

## Custom domain

The domain `prabinpandey.com` is registered at Namecheap and uses Vercel DNS (`ns1/ns2.vercel-dns.com`), so in
Vercel: Project → Settings → Domains → add the domain. For a new domain (for example `prabin.net`):

1. Register it at a registrar (Cloudflare Registrar, Namecheap, Porkbun…).
2. In Vercel → Domains, add `www.newdomain` and the apex `newdomain`.
3. Either point the registrar’s nameservers to Vercel, or add the DNS records Vercel shows
   (apex `A` record and `www` `CNAME`).
4. Choose which hostname is primary; Vercel redirects the other.
5. Update `site.url` in `content/site.ts`, rebuild, and add the new property in Google Search Console.

Keep `prabinpandey.com` registered and redirecting so existing links and search rankings carry over.

## Google Search Console

1. Add a *Domain* property for `prabinpandey.com` (verify with the DNS TXT record in Vercel DNS), or a URL-prefix
   property using `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.
2. Submit `https://www.prabinpandey.com/sitemap.xml`.
3. Use URL Inspection → *Request indexing* on the homepage after each major update.

## Project structure

```
app/            routes (one folder per page), globals.css design system, fonts
components/     header, footer, page head, chart, contact form, embed facade
content/        all site content (edit here)
lib/            SEO metadata and schema.org helpers
public/         résumé PDFs, notebooks, images, icons, OG image, _headers/_redirects
scripts/        résumé builder, asset generator, chart data, end-to-end tests
(previous site: git tag v1-legacy-2026-11)
```
