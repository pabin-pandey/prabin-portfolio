import type { Metadata } from 'next';
import { site } from '@/content/site';

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Path to a 1200×630 image under /public. Defaults to the site card. */
  image?: string;
  type?: 'website' | 'article' | 'profile';
  publishedTime?: string;
};

export const absoluteUrl = (path: string) => (path === '/' ? site.url : `${site.url}${path}`);

/** Builds consistent per-page metadata: title, description, canonical, Open Graph, Twitter. */
export function pageMeta({ title, description, path, image, type = 'website', publishedTime }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image ?? '/og/default.png';
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name,
      locale: site.locale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${site.name} — ${title}` }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
  };
}
