/**
 * Quick local check that tool pages expose the expected per-page SEO signals.
 * Run against `npm run start` on port 3000.
 */
const BASE = process.env.BASE_URL || 'http://localhost:3000';
const SAMPLE = ['/tools/jpg-to-webp', '/tools/image-to-pdf', '/tools/mp4-to-mp3', '/tools/pdf', '/learn/webp-vs-jpg'];

const grab = (html, re) => (html.match(re) || [])[1] || '';

for (const path of SAMPLE) {
  const response = await fetch(BASE + path);
  const html = await response.text();
  console.log(`--- ${path} (${response.status})`);
  console.log(`title:     ${grab(html, /<title>([^<]*)<\/title>/)}`);
  console.log(`h1:        ${grab(html, /<h1[^>]*>([^<]*)<\/h1>/)}`);
  console.log(`canonical: ${grab(html, /rel="canonical" href="([^"]+)"/)}`);
  console.log(`og:image:  ${grab(html, /property="og:image" content="([^"]+)"/)}`);
  console.log(`faq schema: ${html.includes('FAQPage') ? 'yes' : 'no'}`);
}

const sitemap = await (await fetch(BASE + '/sitemap.xml')).text();
console.log(`--- sitemap: ${(sitemap.match(/<loc>/g) || []).length} URLs`);
