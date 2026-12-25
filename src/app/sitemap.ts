import type { MetadataRoute } from 'next';
import { getNews } from '@/lib/data';
import { getSiteUrl } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/news`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/schedule`, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${base}/videos`, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${base}/audio`, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${base}/presenters`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/advertise`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/contact`, changeFrequency: 'yearly', priority: 0.4 },
  ];

  const articles = await getNews();
  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}/news/${a.slug}`,
    lastModified: a.published_at ? new Date(a.published_at) : undefined,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...articleRoutes];
}
