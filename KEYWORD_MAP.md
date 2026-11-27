# FileForge keyword map

One page owns one primary query. Titles, H1s, internal-link anchors and `llms.txt` all use these terms. Targets were assigned from format demand and URL intent, then checked against Search Console `Queries → Pages` on 27 November 2026 (see below).

| Tool page | Primary keyword | Cluster / hub |
|---|---|---|
| `/tools/image-compress` | image compress | Image converters |
| `/tools/image-resize` | image resize | Image converters |
| `/tools/jpg-to-webp` | jpg to webp | Image converters |
| `/tools/webp-to-jpg` | webp to jpg | Image converters |
| `/tools/png-to-jpg` | png to jpg | Image converters |
| `/tools/jpg-to-png` | jpg to png | Image converters |
| `/tools/png-to-webp` | png to webp | Image converters |
| `/tools/background-eraser` | background remover | Image converters |
| `/tools/image-to-pdf` | image to pdf | PDF converters |
| `/tools/jpg-to-pdf` | jpg to pdf | PDF converters |
| `/tools/png-to-pdf` | png to pdf | PDF converters |
| `/tools/webp-to-pdf` | webp to pdf | PDF converters |
| `/tools/pdf-to-jpg` | pdf to jpg | PDF converters |
| `/tools/pdf-to-png` | pdf to png | PDF converters |
| `/tools/pdf-merge` | merge pdf | PDF converters |
| `/tools/pdf-split` | split pdf | PDF converters |
| `/tools/pdf-compress` | compress pdf | PDF converters |
| `/tools/word-to-pdf` | word to pdf | Document converters |
| `/tools/pdf-to-word` | pdf to word | Document converters |
| `/tools/excel-to-pdf` | excel to pdf | Document converters |
| `/tools/ppt-to-pdf` | ppt to pdf | Document converters |
| `/tools/txt-to-pdf` | text to pdf | Document converters |
| `/tools/mp4-to-webm` | mp4 to webm | Video converters |
| `/tools/webm-to-mp4` | webm to mp4 | Video converters |
| `/tools/avi-to-mp4` | avi to mp4 | Video converters |
| `/tools/mov-to-mp4` | mov to mp4 | Video converters |
| `/tools/mkv-to-webm` | mkv to webm | Video converters |
| `/tools/mp3-to-wav` | mp3 to wav | Audio converters |
| `/tools/wav-to-mp3` | wav to mp3 | Audio converters |
| `/tools/m4a-to-mp3` | m4a to mp3 | Audio converters |
| `/tools/mp3-to-aac` | mp3 to aac | Audio converters |
| `/tools/mp3-to-ogg` | mp3 to ogg | Audio converters |
| `/tools/mp4-to-mp3` | video to mp3 | Audio converters |

## Hub and guide pages

| Page | Primary keyword |
|---|---|
| `/tools/image` | image converter |
| `/tools/pdf` | pdf converter |
| `/tools/document` | document converter |
| `/tools/video` | video converter |
| `/tools/audio` | audio converter |
| `/learn/webp-vs-jpg` | webp vs jpg |
| `/learn/png-vs-jpg-transparency` | png vs jpg transparency |
| `/learn/compress-pdf-guide` | how to compress a pdf |

## Cannibalisation rules

1. `image-to-pdf` is the hub for mixed-image queries; `jpg-to-pdf`, `png-to-pdf` and `webp-to-pdf` own their exact format query and link back to the hub.
2. `pdf-to-jpg` (smaller, shareable) and `pdf-to-png` (lossless, crisp text) are separated by intent, not just format.
3. `/tools/mp4-to-mp3` is titled "Video to MP3" because that is the query; the page body states it accepts MP4, AVI, MOV, MKV and WebM. Do not create a second `/tools/video-to-mp3` URL.
4. Format pairs such as `mp4-to-webm` / `webm-to-mp4` are distinct intents; each links to the other through `related` metadata.
5. Search Console check: if a page receives impressions for another tool's primary keyword, move that query into the receiving page's intro/FAQ and change the losing page's angle — do not noindex it.

## Search Console validation (27 November 2026)

- Last 3 months: 101 impressions, 3 clicks, 3% CTR, average position 60.3.
- Last 16 months: 170 impressions, 4 clicks, 2.4% CTR, average position 68.9.
- Pages with impressions (16 months): `/tools/excel-to-pdf` (156), homepage (14), `/about` (1). Only 3 of 45 sitemap URLs were indexed at audit time; this is **insufficient data to conclude either cannibalisation or its absence**. Treat zero-impression pages as an acquisition/indexation problem.
- Top queries for `/tools/excel-to-pdf` (16 months): "excel to pdf online" (19), "online xls to pdf" (19), "xls to pdf" (10), "convert excel to pdf online" (6), "convert xls to pdf" (5), "from xls to pdf" (5).
- Action taken: the Excel page's title, H1, description, intro and FAQs now include the "online" and "xls to pdf" variants that Google is actually showing. Its assigned primary keyword stays "excel to pdf" — the variants are modifiers of the same intent, not a separate page.
- All 33 H1s, titles and descriptions were then re-aligned to their assigned primary keyword. `scripts/verify-seo.mjs` now fails the build check on any mismatch: **33 pages checked, 0 failures**.
- `sitemap.xml` was submitted in Search Console; status: Success. Indexation count depends on a future Google crawl, not on the submission acknowledgment.
