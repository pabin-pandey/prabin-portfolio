import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { ContactForm } from '@/components/ContactForm';
import { pageMeta } from '@/lib/seo';
import { site } from '@/content/site';

export const metadata: Metadata = pageMeta({
  title: 'Contact',
  description: 'Contact Prabin Pandey by email or LinkedIn — finance professional in Philadelphia focused on financial analysis and investment research.',
  path: '/contact',
});

export default function ContactPage() {
  const items: { label: string; value: string; href: string; external?: boolean; download?: boolean }[] = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { label: 'LinkedIn', value: `linkedin.com/in/${site.linkedinHandle}`, href: site.linkedin, external: true },
    { label: 'GitHub', value: `github.com/${site.githubHandle}`, href: site.github, external: true },
    { label: 'Website', value: 'www.prabinpandey.com', href: site.url },
    { label: 'Résumé', value: 'Download PDF', href: site.resume.href, download: true },
  ];
  return (
    <>
      <PageHead
        crumbs={[{ name: 'Contact', path: '/contact' }]}
        eyebrow="Contact"
        title="Get in touch"
        lede="I welcome conversations with recruiters and professionals in investment banking, private equity, asset management and investment research. Email is the fastest way to reach me."
      />
      <section className="section section--flush" style={{ paddingTop: 0 }}>
        <div className="container contact-grid">
          <div>
            <ul className="contact-list">
              {items.map((i) => (
                <li key={i.label}>
                  <span className="label">{i.label}</span>
                  <a
                    href={i.href}
                    {...(i.external ? { target: '_blank', rel: 'noopener me' } : {})}
                    {...(i.download ? { download: '' } : {})}
                  >
                    {i.value}
                    {i.external ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
                  </a>
                </li>
              ))}
              <li>
                <span className="label">Location</span>
                <span style={{ fontSize: '1.05rem', fontWeight: 500 }}>{site.location}</span>
              </li>
            </ul>
          </div>
          <ContactForm to={site.email} />
        </div>
      </section>
    </>
  );
}
