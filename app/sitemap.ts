import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { projects } from '@/content/projects';
import { posts } from '@/content/posts';

export const dynamic = 'force-static';

/** Bump when content changes materially. */
const UPDATED = '2026-11-26';

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: 'monthly' | 'yearly' = 'monthly') => ({
    url: path === '/' ? site.url : `${site.url}${path}`,
    lastModified: UPDATED,
    changeFrequency,
    priority,
  });
  return [
    page('/', 1),
    page('/about', 0.9),
    page('/experience', 0.9),
    page('/research', 0.9),
    page('/projects', 0.9),
    page('/education', 0.8),
    page('/skills', 0.7),
    page('/resume', 0.8),
    page('/contact', 0.6, 'yearly'),
    page('/blog', 0.6),
    ...projects.map((p) => page(`/projects/${p.slug}`, p.featured ? 0.8 : 0.6)),
    ...posts.map((p) => ({ ...page(`/blog/${p.slug}`, 0.5, 'yearly'), lastModified: p.date })),
  ];
}
