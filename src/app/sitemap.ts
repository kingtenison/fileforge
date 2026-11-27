import type { MetadataRoute } from 'next';
import { CATEGORIES, TOOLS } from '@/lib/tools';
import { LEARN_ARTICLES } from '@/lib/learn';
import { CONTENT_UPDATED_AT, SITE_URL, siteUrl } from '@/lib/site';

const LAST_MODIFIED = new Date(`${CONTENT_UPDATED_AT}T00:00:00.000Z`);

export default function sitemap(): MetadataRoute.Sitemap {
  const hubPages: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: siteUrl(`/tools/${category.slug}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const toolPages: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: siteUrl(`/tools/${tool.id}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: tool.popular ? 0.9 : 0.7,
  }));

  const guides: MetadataRoute.Sitemap = LEARN_ARTICLES.map((article) => ({
    url: siteUrl(`/learn/${article.slug}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [
    { url: SITE_URL, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 1 },
    ...hubPages,
    { url: siteUrl('/learn'), lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.6 },
    { url: siteUrl('/benchmarks'), lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.6 },
    { url: siteUrl('/about'), lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.5 },
    { url: siteUrl('/privacy'), lastModified: LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.3 },
    ...toolPages,
    ...guides,
  ];
}
