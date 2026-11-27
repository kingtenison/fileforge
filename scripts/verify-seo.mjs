/**
 * QA gate for per-page SEO signals. Run against a local build or live site:
 *   BASE_URL=https://fileforge-iota.vercel.app node scripts/verify-seo.mjs
 * Fails if a tool page's title/H1/description miss its primary keyword, if the
 * markdown alternate is missing, or if social alt text is generic.
 */
const BASE = process.env.BASE_URL || 'http://localhost:3000';
const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const toolPaths = [...sitemap.matchAll(/<loc>[^<]+\/tools\/([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((id) => !['image', 'pdf', 'document', 'video', 'audio'].includes(id));

const grab = (html, re) => (html.match(re) || [])[1] || '';
const normalize = (s) => s.toLowerCase().replace(/&amp;/g, '&').replace(/[^a-z0-9 ]/g, '');

let failures = 0;
for (const id of toolPaths) {
  const path = `/tools/${id}`;
  const [html, md] = await Promise.all([
    (await fetch(`${BASE}${path}`)).text(),
    (await fetch(`${BASE}${path}/page.md`)).text(),
  ]);
  const keyword = normalize(grab(md, /Primary keyword: ([^\n]+)/));
  const title = normalize(grab(html, /<title>([^<]*)<\/title>/));
  const h1 = normalize(grab(html, /<h1[^>]*>([^<]*)<\/h1>/));
  const description = normalize(grab(html, /name="description" content="([^"]*)"/));
  const issues = [];
  if (!keyword) issues.push('no keyword in markdown');
  if (keyword && !title.includes(keyword)) issues.push('title misses keyword');
  if (keyword && !h1.includes(keyword)) issues.push('H1 misses keyword');
  if (keyword && !description.includes(keyword)) issues.push('description misses keyword');
  if (!html.includes('type="text/markdown"')) issues.push('no markdown alternate');
  const ogAlt = grab(html, /property="og:image:alt" content="([^"]*)"/);
  if (!ogAlt || ogAlt === 'FileForge online file converter') issues.push('generic OG alt');
  if (issues.length) {
    failures++;
    console.log(`${path}: ${issues.join(', ')}`);
  }
}

console.log(`Checked ${toolPaths.length} tool pages; ${failures} failures.`);
process.exit(failures ? 1 : 0);
