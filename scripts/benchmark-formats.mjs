/**
 * Reproducible in-browser format benchmark used by /benchmarks.
 * Generates a deterministic synthetic photo-like image and measures encoded
 * byte sizes with the same browser APIs FileForge uses. Run with Chrome local.
 */
import { chromium } from 'playwright-core';

const executablePath = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = await chromium.launch({ headless: true, executablePath, args: ['--no-sandbox'] });
const page = await browser.newPage();

const result = await page.evaluate(() => {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 800;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(canvas.width, canvas.height);
  let seed = 42;
  for (let i = 0; i < image.data.length; i += 4) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    const x = (i / 4) % canvas.width;
    const y = Math.floor(i / 4 / canvas.width);
    const gradient = 90 + Math.floor((x / canvas.width) * 120);
    const noise = (seed >>> 16) & 31;
    image.data[i] = Math.min(255, gradient + noise);
    image.data[i + 1] = Math.min(255, 130 + Math.floor((y / canvas.height) * 90) + (noise >> 1));
    image.data[i + 2] = 180;
    image.data[i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);

  const bytes = (type, quality) => {
    const url = canvas.toDataURL(type, quality);
    return Math.round((url.length - url.indexOf(',') - 1) * 0.75);
  };

  return {
    png: bytes('image/png'),
    jpgQuality80: bytes('image/jpeg', 0.8),
    jpgQuality60: bytes('image/jpeg', 0.6),
    webpLossy80: bytes('image/webp', 0.8),
    webpLossless: bytes('image/webp', 1),
    dimensions: `${canvas.width}x${canvas.height}`,
    method: 'Synthetic 1200x800 gradient with deterministic noise, encoded in Chrome using Canvas toDataURL.',
    date: '2026-11-27',
  };
});

console.log(JSON.stringify(result, null, 2));
await browser.close();
