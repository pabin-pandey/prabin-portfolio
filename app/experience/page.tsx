import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { pageMeta } from '@/lib/seo';
import { flagship, previousRoles } from '@/content/experience';
import { site } from '@/content/site';
import { DownloadIcon } from '@/components/Icons';

export const metadata: Metadata = pageMeta({
  title: 'Experience',
  description:
    'Professional experience of Prabin Pandey: Staff Accountant I at Flagship Financial Group across general ledger, treasury and cash management, with finance automation estimated to save ~500 hours a year; previously Sethi Clarity Advisers, Temple University and Global IME Bank.',
  path: '/experience',
});

export default function ExperiencePage() {
  const done = flagship.initiatives!.filter((i) => i.status === 'Completed').length;
  return (
    <>
      <PageHead
        crumbs={[{ name: 'Experience', path: '/experience' }]}
        eyebrow="Experience"
        title="Professional experience"
        lede="Financial operations with real money and real deadlines — and the automation that makes it more accurate."
      >
        <div className="btn-row" style={{ marginTop: 'var(--space-5)' }}>
          <a className="btn btn--ghost" href={site.resume.href} download>
            <DownloadIcon />
            Download résumé (PDF)
          </a>
        </div>
      </PageHead>

      <section className="section" id="flagship" aria-labelledby="flagship-title">
        <div className="container role">
          <div className="role__meta">
            <p className="eyebrow">Current</p>
            <h2 id="flagship-title" style={{ fontSize: 'var(--step-3)' }}>
              {flagship.title}
            </h2>
            <p className="role__org">
              {flagship.organization} <span>({flagship.organizationNote})</span>
            </p>
            <p className="role__dates">
              {flagship.start} – {flagship.end}
            </p>
            <ul className="tags" style={{ marginTop: 'var(--space-4)' }} aria-label="Focus areas">
              {flagship.focus!.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <p style={{ color: 'var(--ink-2)', maxWidth: 'var(--measure)' }}>{flagship.summary}</p>
            <h3 className="eyebrow" style={{ marginTop: 'var(--space-6)' }}>
              Key achievements
            </h3>
            <ol className="achievements">
              {flagship.achievements!.map((a, i) => (
                <li key={a.title}>
                  <span className="achievements__num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <div>
                    <h4>{a.title}</h4>
                    <p>{a.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div id="automation" style={{ marginTop: 'var(--space-7)' }}>
              <h3 style={{ fontSize: 'var(--step-2)' }}>Automation portfolio</h3>
              <p style={{ color: 'var(--ink-2)', maxWidth: 'var(--measure)' }}>
                {done} initiatives are in production use; the rest are being built or tested. Together, my automation
                initiatives are estimated to save approximately 500 hours of manual work a year — an internal estimate,
                not an audited figure. Descriptions are generalized to protect confidential processes.
              </p>
              <div className="table-scroll">
                <table className="data-table">
                  <caption>Finance automation initiatives at Flagship Financial Group</caption>
                  <thead>
                    <tr>
                      <th scope="col">Initiative</th>
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {flagship.initiatives!.map((i) => (
                      <tr key={i.name}>
                        <td>{i.name}</td>
                        <td>
                          <span className={`status ${i.status === 'Completed' ? 'status--done' : ''}`}>{i.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="fine-print" style={{ marginTop: 'var(--space-3)' }}>
                Tools: {flagship.tools!.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="prev-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Previously</p>
            <h2 id="prev-title">Earlier experience</h2>
          </div>
          {previousRoles.map((r) => (
            <article className="degree" key={r.id} id={r.id}>
              <div>
                <h3>{r.title}</h3>
                <p className="degree__school">{r.organization}</p>
                <p className="role__dates">
                  {r.start} – {r.end}
                  {r.location ? ` · ${r.location}` : ''}
                </p>
              </div>
              <ul className="bullets" style={{ margin: 0 }}>
                {r.bullets!.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
          <p className="fine-print" style={{ marginTop: 'var(--space-5)' }}>
            Experience is described in my own words. This website is personal and is not affiliated with or endorsed by
            any employer. See also <Link href="/projects/campus-operations-analytics">the Temple campus dashboard case study</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
