/**
 * Central site configuration.
 * Set NEXT_PUBLIC_SITE_URL at build time if you move to a custom domain.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://fileforge-iota.vercel.app').replace(/\/$/, '');

export const SITE_NAME = 'FileForge';
export const SITE_TAGLINE = 'Free Online File Converter';

/** Named author supplied by the site owner; used for Person schema and bylines. */
export const AUTHOR_NAME = 'Engineer Hansen Addy Joy';
export const AUTHOR_TITLE = 'CEO, Odara Studios';
export const AUTHOR_URL = 'https://odarastudios.vercel.app/';

/** Date the editorial content was last materially updated (sitemap + JSON-LD). */
export const CONTENT_UPDATED_AT = '2026-11-27';

export function siteUrl(path: string = ''): string {
  if (!path) return SITE_URL;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
