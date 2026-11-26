import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/PageHead';
import { JsonLd } from '@/components/JsonLd';
import { pageMeta } from '@/lib/seo';
import { postBySlug, posts } from '@/content/posts';
import { site } from '@/content/site';

type Params = { slug: string };
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, type: 'article', publishedTime: p.date });
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const date = new Date(`${p.date}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
  return (
    <article>
      <header className="page-head container">
        <Breadcrumbs
          items={[
            { name: 'Writing', path: '/blog' },
            { name: p.title, path: `/blog/${p.slug}` },
          ]}
        />
        <p className="eyebrow">
          <time dateTime={p.date}>{date}</time> · {p.topics.join(' · ')}
        </p>
        <h1>{p.title}</h1>
        <p className="lede">{p.description}</p>
      </header>
      <div className="container" style={{ paddingBottom: 'var(--space-8)' }}>
        <div className="article">
          {p.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </section>
          ))}
          <hr />
          <p className="muted">
            Related work: <Link href="/projects/genai-finance-system">Portfolio &amp; SEC analytics system with AI model-risk controls</Link>.
          </p>
        </div>
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          author: { '@id': `${site.url}/#person`, '@type': 'Person', name: site.name, url: site.url },
          mainEntityOfPage: `${site.url}/blog/${p.slug}`,
          image: `${site.url}/og/default.png`,
        }}
      />
    </article>
  );
}
