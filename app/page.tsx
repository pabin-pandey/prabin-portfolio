import Link from 'next/link';
import type { Metadata } from 'next';
import { site } from '@/content/site';
import { flagship } from '@/content/experience';
import { degrees, testimonial } from '@/content/education';
import { featuredProjects, projects, categoryLabel } from '@/content/projects';
import { ArrowRight, DownloadIcon } from '@/components/Icons';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMeta({ title: site.title, description: site.description, path: '/', type: 'profile' }),
  title: { absolute: site.title },
};

const pillars = [
  {
    title: 'Financial analysis',
    text: 'Three-statement, DCF, LBO and covenant models built from filings and first principles — and daily reconciliations that make the numbers tie out.',
  },
  {
    title: 'Technology & automation',
    text: 'Python, SQL, VBA and PowerShell tools that turn recurring finance workflows into validated, repeatable processes.',
  },
  {
    title: 'Investment knowledge',
    text: 'Graduate training in asset pricing, derivatives, private equity and portfolio management, with Level I of the CFA Program passed.',
  },
  {
    title: 'Business & operational impact',
    text: 'Hands-on treasury, funding and payment operations alongside Treasury, Dealer Relations, Accounts Payable and Origination teams.',
  },
];

export default function HomePage() {
  const temple = degrees[0];
  const tu = degrees[1];
  return (
    <>
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero__grid">
          <div>
            <p className="eyebrow">Financial analysis · Investment research · Finance technology</p>
            <h1 id="hero-title">{site.name}</h1>
            <p className="hero__role">
              Finance professional combining rigorous analysis, programming and practical operating experience.
            </p>
            <p className="hero__body">
              I hold an MS in Financial Analysis from Temple University’s Fox School of Business and have passed Level I
              of the CFA Program. At Flagship Financial Group I work across general ledger, treasury and cash
              management — reconciling daily loan and cash activity and writing the automation that removes manual work
              from it. My research spans valuation, private equity transactions and derivatives pricing, and I am
              building toward a career in investment banking, private equity and institutional investment management.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/projects">
                View research &amp; projects
                <ArrowRight />
              </Link>
              <a className="btn btn--ghost" href={site.resume.href} download>
                <DownloadIcon />
                Download résumé
              </a>
            </div>
          </div>

          <aside className="ledger" aria-labelledby="ledger-title">
            <p className="ledger__title" id="ledger-title">
              At a glance
            </p>
            <dl>
              <div className="ledger__row">
                <dt>
                  MS Financial Analysis
                  <span>Temple University, Fox School of Business</span>
                </dt>
                <dd>
                  3.98<small>/4.00</small>
                </dd>
              </div>
              <div className="ledger__row">
                <dt>
                  CFA Program
                  <span>Passed Level I · Level II candidate</span>
                </dt>
                <dd>
                  L1<small> passed</small>
                </dd>
              </div>
              <div className="ledger__row">
                <dt>
                  Staff Accountant I, Flagship Financial Group
                  <span>Daily loan origination ACH reconciled</span>
                </dt>
                <dd>
                  $2.8–4.7M<small>/day</small>
                </dd>
              </div>
              <div className="ledger__row">
                <dt>
                  Finance automation
                  <span>Estimated annual time savings*</span>
                </dt>
                <dd>
                  ~500<small> hrs</small>
                </dd>
              </div>
            </dl>
            <p className="ledger__note">*Internal estimate across my automation initiatives; not independently audited.</p>
          </aside>
        </div>
      </section>

      <div className="honors-strip">
        <div className="container">
          <ul aria-label="Academic honors">
            <li>Dean’s Excellence Award, Fox School of Business</li>
            <li>Beta Gamma Sigma Honor Society</li>
            <li>Valedictorian, Tribhuvan Multiple Campus</li>
            <li>CFA Level I passed</li>
          </ul>
        </div>
      </div>

      <section className="section section--flush" aria-labelledby="pillars-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What I bring</p>
            <h2 id="pillars-title">Finance, analysis and code — applied to real operations</h2>
          </div>
          <div className="pillars">
            {pillars.map((p, i) => (
              <div className="pillar" key={p.title}>
                <span className="pillar__num">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="role-title">
        <div className="container role">
          <div className="role__meta">
            <p className="eyebrow">Current role</p>
            <h2 id="role-title">{flagship.title}</h2>
            <p className="role__org">
              {flagship.organization} <span>({flagship.organizationNote})</span>
            </p>
            <p className="role__dates">
              {flagship.start} – {flagship.end}
            </p>
            <p style={{ color: 'var(--ink-2)', marginTop: 'var(--space-4)' }}>{flagship.summary}</p>
            <Link className="text-link" href="/experience">
              Full experience <span className="arrow">→</span>
            </Link>
          </div>
          <ol className="achievements">
            {flagship.achievements!.map((a, i) => (
              <li key={a.title}>
                <span className="achievements__num" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.02rem', fontWeight: 600, margin: '0 0 0.25rem', letterSpacing: 0 }}>
                    {a.title}
                  </h3>
                  <p>{a.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="research-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Selected research &amp; models</p>
            <h2 id="research-title">Work that shows how I think about value and risk</h2>
            <p>
              Case studies set out the problem, method, data, results and limitations — including what each model does not
              capture.
            </p>
          </div>
          <div className="feature-grid">
            {featuredProjects.map((p) => (
              <article className="feature" key={p.slug}>
                <p className="eyebrow" style={{ margin: 0 }}>
                  {categoryLabel(p.category)}
                </p>
                <h3>
                  <Link href={`/projects/${p.slug}`}>{p.title}</Link>
                </h3>
                <p>{p.summary}</p>
                <div className="feature__metric">
                  <span>{p.metrics[p.slug === 'crr-binomial-tree-pricing' ? 2 : 0].label}</span>
                  <strong>{p.metrics[p.slug === 'crr-binomial-tree-pricing' ? 2 : 0].value}</strong>
                </div>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 'var(--space-6)', marginBottom: 0 }}>
            <Link className="text-link" href="/projects">
              All {projects.length} projects and case studies <span className="arrow">→</span>
            </Link>
            <span className="muted" style={{ margin: '0 0.75rem' }}>
              ·
            </span>
            <Link className="text-link" href="/research">
              Research capabilities <span className="arrow">→</span>
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="edu-title">
        <div className="container split">
          <div>
            <p className="eyebrow eyebrow--brass">Education &amp; honors</p>
            <h2 id="edu-title">Academic record</h2>
            <Link className="text-link" href="/education">
              Education and honors <span className="arrow">→</span>
            </Link>
          </div>
          <div className="split split--even" style={{ gap: 'var(--space-6)' }}>
            {[temple, tu].map((d) => (
              <div key={d.id} style={{ borderTop: '1px solid var(--ink)', paddingTop: 'var(--space-4)' }}>
                <h3 style={{ fontSize: 'var(--step-1)', marginBottom: 'var(--space-1)' }}>{d.institution}</h3>
                <p className="muted" style={{ margin: 0, fontSize: '0.95rem' }}>
                  {d.degree} · {d.completed}
                </p>
                <p className="num" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem', margin: 'var(--space-3) 0' }}>
                  {d.gpa.split(' ')[0]} <span style={{ fontSize: '0.95rem', color: 'var(--ink-3)', fontFamily: 'var(--font-sans)' }}>GPA</span>
                </p>
                <ul className="bullets" style={{ margin: 0 }}>
                  {d.honors.map((h) => (
                    <li key={h.title}>
                      <strong style={{ color: 'var(--ink)' }}>{h.title}</strong>
                      {h.detail ? ` — ${h.detail}` : ''}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-label="Faculty recommendation">
        <div className="container">
          <figure className="quote">
            <blockquote>“{testimonial.quote}”</blockquote>
            <figcaption>
              <strong>{testimonial.name}</strong> — {testimonial.role}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="cta-title">
        <div className="container cta">
          <div>
            <h2 id="cta-title">Let’s talk markets, models or process</h2>
            <p>
              I enjoy conversations with professionals in investment banking, private equity, asset management and
              investment research — about the work, the industry and how analysis gets done well.
            </p>
          </div>
          <div className="btn-row">
            <Link className="btn" href="/contact">
              Get in touch
            </Link>
            <a className="btn btn--ghost" href={site.linkedin} target="_blank" rel="noopener me">
              LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
