import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { DownloadIcon } from '@/components/Icons';
import { pageMeta } from '@/lib/seo';
import { site } from '@/content/site';
import resume from '@/content/resume.json';

export const metadata: Metadata = pageMeta({
  title: 'Résumé',
  description:
    'Résumé of Prabin Pandey — Staff Accountant I at Flagship Financial Group; MS Financial Analysis, Temple University (GPA 3.98); passed CFA Level I. Download the one-page PDF.',
  path: '/resume',
});

export default function ResumePage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: 'Résumé', path: '/resume' }]}
        eyebrow={`Résumé · updated ${site.resume.updated}`}
        title="Résumé"
        lede="A one-page summary of my education, experience and selected projects. The PDF is the version to download and share."
      >
        <div className="btn-row" style={{ marginTop: 'var(--space-5)' }}>
          <a className="btn" href={site.resume.href} download>
            <DownloadIcon />
            Download PDF
          </a>
          <a className="btn btn--ghost" href={site.resume.href} target="_blank" rel="noopener">
            Open in browser<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </PageHead>

      <section className="section section--flush" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="resume-sheet">
            <h2>Education</h2>
            {resume.education.map((e) => (
              <div className="resume-item" key={e.institution}>
                <div className="resume-item__head">
                  <h3>{e.institution}</h3>
                  <span className="mono">{e.date}</span>
                </div>
                <p>
                  <em>{e.degree}</em> · {e.gpa}
                </p>
                <ul>
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}

            <h2>Professional experience</h2>
            {resume.experience.map((x) => (
              <div className="resume-item" key={x.organization}>
                <div className="resume-item__head">
                  <h3>{x.organization}</h3>
                  <span className="mono">{x.date}</span>
                </div>
                <p>
                  <em>{x.title}</em>
                  {x.location ? ` · ${x.location}` : ''}
                </p>
                <ul>
                  {x.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}

            <h2>Selected projects</h2>
            {resume.projects.map((p) => (
              <div className="resume-item" key={p.name}>
                <div className="resume-item__head">
                  <h3>{p.name}</h3>
                  {p.date ? <span className="mono">{p.date}</span> : null}
                </div>
                <ul>
                  {p.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}

            <h2>Skills</h2>
            {resume.skills.map((s) => (
              <p key={s.label} style={{ margin: '0 0 0.5rem' }}>
                <strong>{s.label}:</strong> <span style={{ color: 'var(--ink-2)' }}>{s.value}</span>
              </p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
