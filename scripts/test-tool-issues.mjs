/**
 * Non-conversion checks: console errors, hydration warnings, and the error path.
 * Usage: node scripts/test-tool-issues.mjs [baseUrl]
 */
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BASE = process.argv[2] || 'http://localhost:3000';
const T = process.env.TEMP || os.tmpdir();
const executablePath = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const toolIds = [...sitemap.matchAll(/<loc>[^<]+\/tools\/([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((id) => !['image', 'pdf', 'document', 'video', 'audio'].includes(id));

const browser = await chromium.launch({ headless: true, executablePath, args: ['--no-sandbox'] });
const problems = [];

for (const id of toolIds) {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.route(/profitablecpmratenetwork|vercel-analytics|google-analytics|fonts\.googleapis/, (r) => r.abort());
  await page.goto(`${BASE}/tools/${id}`, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(600);
  // Filter benign aborted-resource noise from blocked ad/analytics routes.
  const real = errors.filter((e) => !/ERR_FAILED|Failed to load resource|net::ERR_/i.test(e));
  if (real.length) problems.push({ id, kind: 'console', detail: real.slice(0, 2).join(' | ').slice(0, 180) });
  await ctx.close();
}

// Error path: feed a .txt to an image tool and expect a visible alert, not a crash.
{
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.route(/profitablecpmratenetwork|vercel-analytics|fonts\.googleapis/, (r) => r.abort());
  await page.goto(`${BASE}/tools/jpg-to-webp`, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(800);
  const bad = path.join(T, 'ff-bad.txt');
  fs.writeFileSync(bad, 'not an image');
  await page.locator('input[type=file]').setInputFiles(bad);
  await page.waitForTimeout(500);
  const convertBtn = page.locator('button:has-text("Convert")');
  if (await convertBtn.count() === 0) {
    console.log('Error path OK: uploader rejected the .txt before conversion (no Convert button).');
  } else {
    await convertBtn.click();
    const alert = await page.locator('[role="alert"]').textContent({ timeout: 15000 }).catch(() => null);
    if (!alert || !alert.trim()) problems.push({ id: 'jpg-to-webp', kind: 'error-path', detail: 'no visible error for invalid input' });
    else console.log(`Error path OK: "${alert.trim().slice(0, 80)}"`);
  }
  await ctx.close();
}

await browser.close();

if (problems.length) {
  for (const p of problems) console.log(`ISSUE  ${p.id.padEnd(20)} [${p.kind}] ${p.detail}`);
  console.log(`\n${problems.length} issue(s) across ${toolIds.length} tool pages.`);
  process.exitCode = 1;
} else {
  console.log(`\nNo console/hydration issues across ${toolIds.length} tool pages; error path OK.`);
}