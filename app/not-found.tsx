import Link from 'next/link';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="page-head container" style={{ paddingBottom: 'var(--space-9)' }}>
      <p className="eyebrow">404</p>
      <h1>This page doesn’t exist</h1>
      <p className="lede">The link may be out of date. Projects from the previous version of this site have moved to new addresses.</p>
      <div className="btn-row" style={{ marginTop: 'var(--space-5)' }}>
        <Link className="btn" href="/">
          Home
        </Link>
        <Link className="btn btn--ghost" href="/projects">
          Projects
        </Link>
        <Link className="btn btn--ghost" href="/contact">
          Contact
        </Link>
      </div>
    </section>
  );
}
