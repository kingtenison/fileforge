import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    // One group for every crawler: named AI groups would shadow the shared
    // /api/ disallow under robots.txt group-matching rules.
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/admin/'] }],
    sitemap: siteUrl('/sitemap.xml'),
    host: siteUrl(),
  };
}
