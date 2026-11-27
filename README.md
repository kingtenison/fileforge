# FileForge

Free online file converter built with Next.js 16, React 19 and Tailwind CSS 4. 33 conversion tools across images, PDF, documents, video and audio. Most conversions run in the browser, so files are never uploaded.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Optional environment variables are documented in `.env.example`. Copy it to `.env.local`. The site works without any keys: document/audio conversions use a free public fallback provider, and CloudConvert is used automatically when `CLOUDCONVERT_API_KEY` is set.

## Conversion engines

| Category | Engine |
|---|---|
| Images (compress, resize, format conversion, background removal) | Canvas + on-device ONNX model |
| PDF (image→PDF, PDF→image, merge, split, compress) | jsPDF, PDF.js, pdf-lib |
| Text → PDF | jsPDF |
| Video → video | FFmpeg WASM (engine downloaded from CDN on first use) |
| Documents (Word, Excel, PPT, PDF↔Word) | CloudConvert (if configured) or free Convert.FAST fallback |
| Audio (MP3/WAV/M4A/AAC/OGG, video→MP3) | Convert.FAST |

Max file size: 50MB per file.

## Testing converters

With the app running:

```bash
node scripts/test-converters.mjs   # browser-based converters (requires local Chrome/Edge)
node scripts/test-heavy.mjs        # background removal + API-backed converters
node scripts/test-video.mjs        # FFmpeg video converters
```

`CHROME_PATH` can override the Chrome executable used by the tests.

## SEO / AEO

- See `SEO_AEO_AUDIT.md` for the audit and `KEYWORD_MAP.md` for the one-keyword-per-page map.
- Every tool has hand-written copy in `src/lib/tool-seo.ts` — unique title, H1, intro, steps, benefits, FAQs, format notes and sibling links. There is no shared FAQ block between tool pages.
- Category hubs live at `/tools/image`, `/tools/pdf`, `/tools/document`, `/tools/video` and `/tools/audio`.
- Educational guides live at `/learn` and link into the relevant tools; measured format data lives at `/benchmarks`.
- Each tool has a machine-readable `/tools/<id>/page.md` version and its own generated social image at `/tools/<id>/opengraph-image`.
- `/llms.txt` is generated from the tool registry and lists tools, hubs, guides and markdown versions for LLM crawlers.
- Guides and tool pages carry a named author and cited primary sources.
- Canonical URLs, Open Graph and the sitemap use `NEXT_PUBLIC_SITE_URL` (set it in production if the domain changes).

### Useful SEO scripts

```bash
node scripts/verify-seo.mjs                 # fails if any tool page misses its keyword/markdown/OG alt
node scripts/audit-content-uniqueness.mjs   # flags duplicate FAQ sets and over-long titles
node scripts/measure-cwv.mjs /              # local FCP/LCP/CLS lab check (needs Chrome + running server)
node scripts/benchmark-formats.mjs          # regenerate the published PNG/JPG/WebP size benchmark
npm run indexnow                            # submit the live sitemap to Bing IndexNow (needs INDEXNOW_KEY)
```

The site is deployed and `/sitemap.xml` is submitted in Search Console. Bing discovery via `npm run indexnow` has been run; repeat it after content changes. `KEYWORD_MAP.md` records the Search Console query validation.
