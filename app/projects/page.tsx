import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { ProjectRow } from '@/components/ProjectRow';
import { pageMeta } from '@/lib/seo';
import { categories, projects } from '@/content/projects';

export const metadata: Metadata = pageMeta({
  title: 'Projects & Case Studies',
  description:
    'Financial modeling, valuation, private equity, derivatives pricing and portfolio analytics projects by Prabin Pandey — Excel models, Python and R notebooks, Power BI and Tableau dashboards, each with a full case study.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: 'Projects', path: '/projects' }]}
        eyebrow="Projects & case studies"
        title="Models, research and analytics"
        lede={`${projects.length} projects across valuation, private equity, derivatives and portfolio analytics. Each case study sets out the objective, method, data, results and limitations.`}
      >
        <nav aria-label="Project categories" style={{ marginTop: 'var(--space-5)' }}>
          <ul className="tags">
            {categories.map((c) => (
              <li key={c.id} style={{ padding: 0 }}>
                <a href={`#${c.id}`} style={{ display: 'inline-block', padding: '4px 12px', textDecoration: 'none' }}>
                  {c.label}{' '}
                  <span className="muted">({projects.filter((p) => p.category === c.id).length})</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHead>

      {categories.map((c) => {
        const list = projects.filter((p) => p.category === c.id);
        return (
          <section key={c.id} id={c.id} className="section" aria-labelledby={`${c.id}-title`}>
            <div className="container split">
              <div>
                <h2 id={`${c.id}-title`} style={{ fontSize: 'var(--step-2)' }}>
                  {c.label}
                </h2>
                <p className="muted" style={{ fontSize: '0.95rem' }}>
                  {c.blurb}
                </p>
              </div>
              <ul className="project-list">
                {list.map((p) => (
                  <ProjectRow key={p.slug} p={p} />
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </>
  );
}
