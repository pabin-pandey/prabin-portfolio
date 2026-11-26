import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { HonorIcon, ExternalIcon } from '@/components/Icons';
import { pageMeta } from '@/lib/seo';
import { cfaStatus, degrees, testimonial } from '@/content/education';
import { site } from '@/content/site';

export const metadata: Metadata = pageMeta({
  title: 'Education & Honors',
  description:
    'Prabin Pandey: MS in Financial Analysis, Temple University Fox School of Business (GPA 3.98/4.00, Dean’s Excellence Award, Beta Gamma Sigma); BBA, Tribhuvan University (GPA 3.81, Valedictorian); passed Level I of the CFA Program.',
  path: '/education',
});

export default function EducationPage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: 'Education & Honors', path: '/education' }]}
        eyebrow="Education & honors"
        title="Academic record"
        lede="Two degrees completed with top-of-class results, and continued professional study through the CFA Program."
      />

      <section className="section section--flush">
        <div className="container">
          {degrees.map((d) => (
            <article className="degree" key={d.id} aria-labelledby={`${d.id}-title`}>
              <div>
                <p className="eyebrow">{d.completed}</p>
                <h2 id={`${d.id}-title`} style={{ fontSize: 'var(--step-3)', marginBottom: 'var(--space-1)' }}>
                  {d.institution}
                </h2>
                <p className="degree__school">
                  {d.school ? `${d.school} · ` : ''}
                  {d.location}
                </p>
                <dl className="degree__facts">
                  <div>
                    <dt>Degree</dt>
                    <dd style={{ fontSize: '1.15rem' }}>{d.degree}</dd>
                  </div>
                  <div>
                    <dt>GPA</dt>
                    <dd>{d.gpa}</dd>
                  </div>
                </dl>
              </div>
              <div>
                <h3 className="eyebrow eyebrow--brass">Honors &amp; distinctions</h3>
                <ul className="honor-list">
                  {d.honors.map((h) => (
                    <li key={h.title}>
                      <HonorIcon />
                      <div>
                        <strong>{h.title}</strong>
                        {h.detail ? <span>{h.detail}</span> : null}
                      </div>
                    </li>
                  ))}
                </ul>
                {d.coursework ? (
                  <>
                    <h3 className="eyebrow">Selected coursework</h3>
                    <ul className="tags">
                      {d.coursework.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="cfa-title">
        <div className="container split">
          <div>
            <p className="eyebrow">Professional study</p>
            <h2 id="cfa-title">CFA Program</h2>
            <p className="fine-print">{cfaStatus.disclaimer}</p>
          </div>
          <div>
            <div className="cfa-panel">
              <div className="cfa-step">
                <span className="cfa-step__label">Level I</span>
                <span className="cfa-step__value">Passed · {site.cfa.levelOnePassed}</span>
                <a className="text-link" href={site.cfa.levelOneCredentialUrl} target="_blank" rel="noopener" style={{ fontSize: '0.92rem' }}>
                  Verify credential (CFA Institute) <ExternalIcon />
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </div>
              <div className="cfa-step">
                <span className="cfa-step__label">Level II</span>
                <span className="cfa-step__value">
                  Candidate{site.cfa.showLevelTwoExamWindow ? ` · ${site.cfa.levelTwoExamWindow} exam` : ''}
                </span>
                <span className="fine-print">{cfaStatus.levelTwo}</span>
              </div>
            </div>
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
    </>
  );
}
