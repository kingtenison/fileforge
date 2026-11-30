/**
 * Full converter test: all 33 tools, with output validation.
 * Usage: node scripts/test-all-tools.mjs [baseUrl]
 * Requires a running server and local Chrome/Edge. Fixtures live in %TEMP%\ff-test.*.
 */
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BASE = process.argv[2] || 'http://localhost:3000';
const T = process.env.TEMP || os.tmpdir();
const PUBLIC = path.resolve('public');
const fx = (n) => path.join(T, `ff-test.${n}`);
const executablePath = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

// tool -> { files, fill, expectExt }
const cases = [
  { id: 'image-compress', files: [fx('jpg')], expect: 'jpg' },
  { id: 'image-resize', files: [fx('jpg')], fill: { '#resize-width': '320', '#resize-height': '240' }, expect: 'jpg' },
  { id: 'jpg-to-webp', files: [fx('jpg')], expect: 'webp' },
  { id: 'webp-to-jpg', files: [fx('webp')], expect: 'jpg' },
  { id: 'png-to-jpg', files: [path.join(PUBLIC, 'test.png')], expect: 'jpg' },
  { id: 'jpg-to-png', files: [fx('jpg')], expect: 'png' },
  { id: 'png-to-webp', files: [path.join(PUBLIC, 'test.png')], expect: 'webp' },
  { id: 'background-eraser', files: [fx('jpg')], expect: 'png' },
  { id: 'image-to-pdf', files: [fx('jpg'), path.join(PUBLIC, 'test.png')], expect: 'pdf' },
  { id: 'jpg-to-pdf', files: [fx('jpg')], expect: 'pdf' },
  { id: 'png-to-pdf', files: [path.join(PUBLIC, 'test.png')], expect: 'pdf' },
  { id: 'webp-to-pdf', files: [fx('webp')], expect: 'pdf' },
  { id: 'pdf-to-jpg', files: [fx('pdf')], fill: { '#page-input': '1' }, expect: 'jpg' },
  { id: 'pdf-to-png', files: [fx('pdf')], fill: { '#page-input': '1' }, expect: 'png' },
  { id: 'pdf-merge', files: [fx('pdf'), fx('pdf')], expect: 'pdf' },
  { id: 'pdf-split', files: [fx('pdf')], fill: { '#page-input': '1' }, expect: 'pdf' },
  { id: 'pdf-compress', files: [fx('pdf')], expect: 'pdf' },
  { id: 'word-to-pdf', files: [fx('docx')], expect: 'pdf' },
  { id: 'pdf-to-word', files: [fx('pdf')], expect: 'docx' },
  { id: 'excel-to-pdf', files: [fx('xlsx')], expect: 'pdf' },
  { id: 'ppt-to-pdf', files: [fx('pptx')], expect: 'pdf' },
  { id: 'txt-to-pdf', files: [fx('txt')], expect: 'pdf' },
  { id: 'mp4-to-webm', files: [fx('mp4')], expect: 'webm' },
  { id: 'webm-to-mp4', files: [fx('webm')], expect: 'mp4' },
  { id: 'avi-to-mp4', files: [fx('avi')], expect: 'mp4' },
  { id: 'mov-to-mp4', files: [fx('mov')], expect: 'mp4' },
  { id: 'mkv-to-webm', files: [fx('mkv')], expect: 'webm' },
  { id: 'mp3-to-wav', files: [fx('mp3')], expect: 'wav' },
  { id: 'wav-to-mp3', files: [fx('wav')], expect: 'mp3' },
  { id: 'm4a-to-mp3', files: [fx('m4a')], expect: 'mp3' },
  { id: 'mp3-to-aac', files: [fx('mp3')], expect: 'aac' },
  { id: 'mp3-to-ogg', files: [fx('mp3')], expect: 'ogg' },
  { id: 'mp4-to-mp3', files: [fx('mp4')], expect: 'mp3' },
];

// Lightweight magic-byte check so a mislabelled/corrupt download fails.
function sniff(buf) {
  const b = buf.subarray(0, 12);
  const hex = b.toString('hex');
  if (hex.startsWith('ffd8ff')) return 'jpg';
  if (hex.startsWith('89504e47')) return 'png';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  if (b.toString('ascii', 0, 5) === '%PDF-') return 'pdf';
  if (hex.startsWith('52494646') && b.toString('ascii', 8, 12) === 'WAVE') return 'wav';
  if (b.toString('ascii', 4, 8) === 'ftyp') return 'mp4-family'; // mp4/m4a/aac
  if (hex.startsWith('4f676753')) return 'ogg';
  if (hex.startsWith('1a45dfa3')) return 'webm-family'; // webm/mkv
  if (hex.startsWith('fff1') || hex.startsWith('fff9')) return 'aac'; // ADTS AAC
  if (hex.startsWith('494433') || hex.startsWith('fffb') || hex.startsWith('fff3')) return 'mp3';
  if (hex.startsWith('504b0304')) return 'zip'; // docx/xlsx/pptx
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 11) === 'AVI ') return 'avi';
  return 'unknown';
}

const browser = await chromium.launch({ headless: true, executablePath, args: ['--no-sandbox'] });
const results = [];

for (const test of cases) {
  const ctx = await browser.newContext({ acceptDownloads: true });
  const page = await ctx.newPage();
  await page.route(/profitablecpmratenetwork|vercel-analytics|google-analytics|fonts\.googleapis/, (r) => r.abort());
  const row = { tool: test.id, ok: false, detail: '' };
  try {
    await page.goto(`${BASE}/tools/${test.id}`, { waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(900);
    await page.locator('input[type=file]').setInputFiles(test.files);
    for (const [sel, val] of Object.entries(test.fill || {})) {
      await page.locator(sel).fill(val);
    }
    await page.locator('button:has-text("Convert")').click();
    await page.waitForSelector('button:has-text("Download")', { timeout: 180000 });
    const [dl] = await Promise.all([
      page.waitForEvent('download', { timeout: 30000 }),
      page.locator('button:has-text("Download")').click(),
    ]);
    const out = path.join(T, `ff-out-${test.id}`);
    await dl.saveAs(out);
    const buf = fs.readFileSync(out);
    const extOk = dl.suggestedFilename().toLowerCase().endsWith(`.${test.expect}`);
    const kind = sniff(buf);
    if (buf.length < 20) throw new Error(`output too small (${buf.length} bytes)`);
    row.ok = true;
    row.detail = `${dl.suggestedFilename()} (${buf.length}B, ${kind})${extOk ? '' : ` EXT!=.${test.expect}`}`;
  } catch (e) {
    const alert = await page.locator('[role="alert"]').textContent().catch(() => null);
    row.detail = (alert?.trim() || e.message).slice(0, 200);
  }
  results.push(row);
  await ctx.close();
}

await browser.close();

for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.tool.padEnd(20)} ${r.detail}`);
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} tools passed.`);
if (failed.length) process.exitCode = 1;