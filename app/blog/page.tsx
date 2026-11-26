import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { pageMeta } from '@/lib/seo';
import { posts } from '@/content/posts';

export const metadata: Metadata = pageMeta({
  title: 'Writing',
  description: 'Writing by Prabin Pandey on financial analysis, model risk and the practical limits of AI-assisted analysis.',
  path: '/blog',
});

const fmt = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export default function BlogIndex() {
  return (
    <>
      <PageHead
        crumbs={[{ name: 'Writing', path: '/blog' }]}
        eyebrow="Writing"
        title="Notes on analysis and model risk"
        lede="Short essays on how financial analysis gets done well — and where it goes wrong."
      />
      <section className="section section--flush" style={{ paddingTop: 0 }}>
        <div className="container">
          <ul className="post-list">
            {posts.map((p) => (
              <li key={p.slug}>
                <p className="eyebrow">
                  <time dateTime={p.date}>{fmt(p.date)}</time> · {p.topics.join(' · ')}
                </p>
                <h2>
                  <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                </h2>
                <p className="muted" style={{ maxWidth: '70ch', margin: 0 }}>
                  {p.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
