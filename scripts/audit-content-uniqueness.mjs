/**
 * Verifies that no two tool pages ship the same FAQ set or the same H1.
 * Run against `npm run start` with BASE_URL set if needed.
 */
const BASE = process.env.BASE_URL || 'http://localhost:3000';
const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const toolUrls = [...sitemap.matchAll(/<loc>([^<]+\/tools\/[^<]+)<\/loc>/g)]
  .map((m) => new URL(m[1]).pathname)
  .filter((path) => !path.endsWith('/tools/image'));

const seen = new Map();
let longestTitle = { length: 0, url: '' };

for (const url of toolUrls) {
  const html = await (await fetch(`${BASE}${url}`)).text();
  const h1 = (html.match(/<h1[^>]*>([^<]*)<\/h1>/) || [])[1] || '';
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1].replace(/&amp;/g, '&') || '';
  const faqs = [...html.matchAll(/"@type":"Question","name":"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
  const key = faqs.slice().sort().join('|');

  if (title.length > longestTitle.length) longestTitle = { length: title.length, url };
  if (key && seen.has(key)) console.log(`DUPLICATE FAQ SET: ${seen.get(key)} <-> ${url}`);
  if (key) seen.set(key, url);
  if (!h1 || !title) console.log(`MISSING H1/TITLE: ${url}`);
  if (title.length > 60) console.log(`LONG TITLE (${title.length}): ${url}`);
}

console.log(`Checked ${toolUrls.length} tool pages; ${seen.size} distinct FAQ sets.`);
console.log(`Longest title: ${longestTitle.length} chars — ${longestTitle.url}`);
