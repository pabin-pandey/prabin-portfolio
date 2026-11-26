import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { pageMeta } from '@/lib/seo';
import { skillGroups } from '@/content/skills';

export const metadata: Metadata = pageMeta({
  title: 'Skills & Technology',
  description:
    'Prabin Pandey’s skills in financial analysis, programming and automation (Python, SQL, Excel VBA, PowerShell), and analytics (Power BI, Tableau, statistics) — each linked to the work where it is used.',
  path: '/skills',
});

export default function SkillsPage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: 'Skills & Technology', path: '/skills' }]}
        eyebrow="Skills & technology"
        title="What I work with"
        lede="Grouped by the job each skill does. Instead of self-rated proficiency bars, every group points to the work where the skill is used."
      />
      <section className="section">
        <div className="container skill-groups">
          {skillGroups.map((g) => (
            <section className="skill-group" key={g.id} id={g.id} aria-labelledby={`${g.id}-title`}>
              <div>
                <h2 id={`${g.id}-title`}>{g.title}</h2>
                <p>{g.description}</p>
              </div>
              <div>
                <ul className="tags" aria-label={`${g.title} skills`}>
                  {g.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <p className="evidence">
                  <span>Evidence:</span>
                  {g.evidence.map((e) => (
                    <Link key={e.href} href={e.href}>
                      {e.label}
                    </Link>
                  ))}
                </p>
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
