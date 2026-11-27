/**
 * Local lab check for Core Web Vitals on the running production build.
 * Field data still requires PageSpeed Insights / Search Console.
 *
 * Usage: npm run build && npm run start
 *        node scripts/measure-cwv.mjs [path]
 */
import { chromium } from 'playwright-core';

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const path = process.argv[2] || '/';
const executablePath = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const browser = await chromium.launch({ headless: true, executablePath, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });

await page.addInitScript(() => {
  window.__lcp = 0;
  window.__cls = 0;
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) window.__lcp = entry.startTime;
  }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__cls += entry.value;
  }).observe({ type: 'layout-shift', buffered: true });
});

const started = Date.now();
await page.goto(`${BASE}${path}`, { waitUntil: 'domcontentloaded', timeout: 30000 });
await page.waitForTimeout(3000);

const metrics = await page.evaluate(() => ({
  lcp: Math.round(window.__lcp),
  cls: Number(window.__cls.toFixed(4)),
  fcp: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0),
  domContentLoaded: Math.round(performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart),
  transferredKb: Math.round(performance.getEntriesByType('resource').reduce((sum, r) => sum + (r.transferSize || 0), 0) / 1024),
}));

console.log(`${path} (local lab run, ${Date.now() - started}ms wall time)`);
console.log(`FCP: ${metrics.fcp}ms  LCP: ${metrics.lcp}ms  CLS: ${metrics.cls}  DCL: ${metrics.domContentLoaded}ms`);
console.log(`Transferred: ${metrics.transferredKb} KB`);
console.log('Targets: LCP < 2500ms, CLS < 0.1, FCP < 1800ms');

await browser.close();
