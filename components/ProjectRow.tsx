import Link from 'next/link';
import type { Project } from '@/content/projects';

export function ProjectRow({ p, headingLevel = 3 }: { p: Project; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as 'h2' | 'h3';
  const m = p.metrics[0];
  return (
    <li>
      <article className="project-row">
        <div>
          <H className="project-row__title">
            <Link href={`/projects/${p.slug}`}>{p.title}</Link>
          </H>
          {p.context ? <p className="project-row__context">{p.context}</p> : null}
          <p className="project-row__summary">{p.summary}</p>
        </div>
        <div className="project-row__meta">
          <div>
            <span className="muted">{m.label}: </span>
            <span className="mono" style={{ color: 'var(--ink)' }}>
              {m.value}
            </span>
          </div>
          <div>{p.tools.join(' · ')}</div>
        </div>
      </article>
    </li>
  );
}
