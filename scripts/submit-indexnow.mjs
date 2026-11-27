/**
 * Submit the live sitemap to Bing IndexNow so new tool pages are discovered
 * quickly. Requires INDEXNOW_KEY in the environment; the matching key file is
 * already served from public/<key>.txt once deployed.
 *
 * Usage:  INDEXNOW_KEY=yourkey npm run indexnow
 */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://fileforge-iota.vercel.app').replace(/\/$/, '');
const key = process.env.INDEXNOW_KEY;

if (!key) {
  console.error('INDEXNOW_KEY is not set. Generate a key and set it in Vercel + .env.local.');
  process.exit(1);
}

const sitemapUrl = `${SITE_URL}/sitemap.xml`;
const sitemap = await fetch(sitemapUrl).then((r) => {
  if (!r.ok) throw new Error(`Could not fetch ${sitemapUrl}: ${r.status}`);
  return r.text();
});

const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (!urlList.length) {
  console.error('No URLs found in the sitemap.');
  process.exit(1);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(SITE_URL).host,
    key,
    keyLocation: `${SITE_URL}/${key}.txt`,
    urlList,
  }),
});

const body = await response.text();
console.log(`IndexNow: ${response.status} ${response.statusText}`);
console.log(`Submitted ${urlList.length} URLs from ${sitemapUrl}`);
if (!response.ok) console.error(body);
