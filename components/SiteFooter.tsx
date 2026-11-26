import Link from 'next/link';
import { footerNav, nav, site } from '@/content/site';
import { cfaStatus } from '@/content/education';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--ink)', margin: '0 0 0.5rem' }}>
              {site.name}
            </p>
            <p style={{ margin: 0, maxWidth: '42ch' }}>
              Finance professional focused on financial analysis, investment research and the automation of financial
              workflows. {site.location}.
            </p>
          </div>
          <nav aria-label="Footer">
            <h2>Site</h2>
            <ul>
              {[...nav, ...footerNav].map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href={site.linkedin} rel="me noopener" target="_blank">
                  LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={site.github} rel="me noopener" target="_blank">
                  GitHub<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={site.resume.href} download>
                  Résumé (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-legal">
          <p style={{ margin: 0 }}>
            © {new Date().getFullYear()} {site.name}. Personal website; views and work shown are my own and do not
            represent any current or former employer.
          </p>
          <p style={{ margin: 0 }}>{cfaStatus.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
