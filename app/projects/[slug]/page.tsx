import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/PageHead';
import { EmbedFacade } from '@/components/EmbedFacade';
import { FanChart } from '@/components/FanChart';
import { ExternalIcon } from '@/components/Icons';
import { pageMeta } from '@/lib/seo';
import { categoryLabel, projectBySlug, projects } from '@/content/projects';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  return pageMeta({
    title: p.title,
    description: p.summary.length > 158 ? `${p.summary.slice(0, 155).replace(/\s+\S*$/, '')}…` : p.summary,
    path: `/projects/${p.slug}`,
    type: 'article',
  });
}

const SECTIONS = [
  ['objective', 'Objective'],
  ['problem', 'Business problem'],
  ['methodology', 'Methodology'],
  ['data', 'Data & assumptions'],
  ['analysis', 'Analysis'],
  ['results', 'Results'],
  ['limitations', 'Limitations'],
  ['findings', 'Key findings'],
] as const;

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <article>
      <header className="page-head container">
        <Breadcrumbs
          items={[
            { name: 'Projects', path: '/projects' },
            { name: p.title, path: `/projects/${p.slug}` },
          ]}
        />
        <p className="eyebrow">
          {categoryLabel(p.category)}
          {p.year ? ` · ${p.year}` : ''}
        </p>
        <h1 style={{ fontSize: 'var(--step-4)' }}>{p.title}</h1>
        <p className="lede">{p.subtitle}</p>
        {p.context ? (
          <p className="fine-print" style={{ marginTop: 'var(--space-3)' }}>
            {p.context}
          </p>
        ) : null}
      </header>

      <div className="container">
        <dl className="metric-strip">
          {p.metrics.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="section section--flush" aria-label="Case study">
        <div className="container case-layout">
          <div>
            <p className="lede" style={{ fontSize: '1.12rem', marginBottom: 'var(--space-6)' }}>
              {p.summary}
            </p>
            {p.embed ? (
              <div style={{ marginBottom: 'var(--space-6)' }}>
                <EmbedFacade src={p.embed.src} title={p.embed.title} fallbackHref={p.links[0]?.href ?? p.embed.src} />
              </div>
            ) : null}
            {p.image ? (
              <figure className="figure" style={{ marginBottom: 'var(--space-6)' }}>
                <img src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} loading="lazy" decoding="async" />
                <figcaption>Dashboard preview. The live report requires Temple University organizational access.</figcaption>
              </figure>
            ) : null}
            {p.slug === 'monte-carlo-gbm-simulation' || p.slug === 'crr-binomial-tree-pricing' ? (
              <div style={{ marginBottom: 'var(--space-6)' }}>
                <FanChart />
              </div>
            ) : null}
            {SECTIONS.map(([key, label]) => (
              <section className="case-section" key={key} aria-labelledby={`cs-${key}`}>
                <h2 id={`cs-${key}`}>{label}</h2>
                <p>{p[key]}</p>
              </section>
            ))}
            {p.code ? (
              <section className="case-section" aria-labelledby="cs-code">
                <h2 id="cs-code">Implementation</h2>
                <figure className="code-block">
                  <figcaption>{p.code.caption}</figcaption>
                  <pre tabIndex={0} aria-label={`${p.code.language} code`}>
                    <code>{p.code.source}</code>
                  </pre>
                </figure>
              </section>
            ) : null}
          </div>

          <aside className="case-aside" aria-label="Project details">
            <div>
              <h2>Technology</h2>
              <ul className="tags">
                {p.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            {p.links.length ? (
              <div>
                <h2>Materials</h2>
                <ul className="link-list">
                  {p.links.map((l) => {
                    const external = l.href.startsWith('http');
                    return (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          {...(external ? { target: '_blank', rel: 'noopener' } : l.kind === 'notebook' ? { download: '' } : {})}
                        >
                          <span>
                            {l.label}
                            {external ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
                          </span>
                          {external ? <ExternalIcon /> : null}
                        </a>
                      </li>
                    );
                  })}
                </ul>
                {p.links.some((l) => l.kind === 'model') ? (
                  <p className="fine-print" style={{ marginTop: 'var(--space-3)' }}>
                    Excel models open read-only in Microsoft OneDrive.
                  </p>
                ) : null}
              </div>
            ) : null}
            <div>
              <h2>More work</h2>
              <ul className="link-list">
                <li>
                  <Link href="/projects">All projects</Link>
                </li>
                <li>
                  <Link href="/research">Research capabilities</Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <nav className="container" aria-label="More projects" style={{ paddingBottom: 'var(--space-8)' }}>
        <div className="pager">
          <Link href={`/projects/${prev.slug}`}>
            <small>Previous</small>
            <span>{prev.title}</span>
          </Link>
          <Link href={`/projects/${next.slug}`}>
            <small>Next</small>
            <span>{next.title}</span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
