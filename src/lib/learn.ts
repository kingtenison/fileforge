export interface LearnSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LearnSource {
  title: string;
  url: string;
}

export interface LearnTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface LearnArticle {
  slug: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  sections: LearnSection[];
  relatedTools: string[];
  publishedAt: string;
  modifiedAt: string;
  sources: LearnSource[];
  table: LearnTable;
}

/** Editorial guides that answer format-choice questions and link into tools. */
export const LEARN_ARTICLES: LearnArticle[] = [
  {
    slug: 'webp-vs-jpg',
    title: 'WebP vs JPG: Which Image Format Should You Use?',
    h1: 'WebP vs JPG: Which Image Format Should You Use?',
    description: 'WebP is usually 25–35% smaller than JPG at the same visual quality. Compare compression, browser support and file size to decide which format to use.',
    intro: "JPG has been the default for photos for decades. WebP was designed to deliver the same pictures in fewer bytes. If you publish images on the web, the choice affects page speed, storage and whether the picture simply works everywhere. We measured five encodings of the same synthetic image and found WebP was not always smaller, so here is how the two formats actually differ and when each one is the better tool.",
    sections: [
      {
        heading: 'File size and visual quality',
        paragraphs: [
          'WebP uses more efficient prediction and entropy coding than the JPEG standard. For photographs, that typically translates to roughly 25–35% smaller files at a visually similar quality setting. The gain is largest on images with large smooth areas — skies, walls and out-of-focus backgrounds — and smaller on very noisy or finely detailed shots.',
          'Both formats are lossy by default, so repeated editing degrades the image. WebP also has a lossless mode, which JPG does not. If you need an exact pixel-for-pixel copy, lossless WebP or PNG is the correct choice, not JPG.',
        ],
        bullets: [
          'JPG: universally understood, smaller than PNG, lossy only.',
          'WebP: smaller than JPG, supports lossless and transparency, lossy by default.',
        ],
      },
      {
        heading: 'Browser and app support',
        paragraphs: [
          'Every current version of Chrome, Edge, Firefox, Safari, Android and iOS can display WebP. The remaining problem is not browsers — it is older software, some email clients, print workflows and legacy image editors that still expect JPG.',
          'If an image must open on an unknown device or be imported into an older application, JPG remains the safe option. If the image is going on a website you control, WebP is almost always fine.',
        ],
      },
      {
        heading: 'When to choose WebP',
        paragraphs: [
          'Choose WebP for website hero images, product galleries, blog thumbnails and any asset that is downloaded many times. Smaller files improve Largest Contentful Paint and reduce bandwidth for visitors on mobile connections.',
        ],
      },
      {
        heading: 'When to keep JPG',
        paragraphs: [
          'Keep JPG when you are emailing an image to a client, uploading to a platform that has not adopted WebP, or handing an asset to a print or design workflow that only accepts JPG. Compatibility is worth more than a few kilobytes in those cases.',
        ],
      },
      {
        heading: 'Switching formats',
        paragraphs: [
          'You can compare both formats yourself: convert the same photo with FileForge and check the resulting file sizes. Conversion runs in your browser, so the original image is never uploaded. You can also convert WebP back to JPG when a recipient needs the older format.',
        ],
      },
    ],
    relatedTools: ['jpg-to-webp', 'webp-to-jpg', 'image-compress'],
    publishedAt: '2026-11-27',
    modifiedAt: '2026-11-27',
    sources: [
      { title: 'Google Developers — WebP', url: 'https://developers.google.com/speed/webp' },
      { title: 'MDN — Image file format types', url: 'https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types' },
      { title: 'Can I use — WebP', url: 'https://caniuse.com/webp' },
    ],
    table: {
      caption: 'JPG and WebP compared for typical web photographs',
      headers: ['Format', 'Best for', 'Typical size vs JPG', 'Transparency'],
      rows: [
        ['JPG', 'Photos, universal sharing', 'Baseline', 'No'],
        ['WebP (lossy)', 'Websites, product images', 'Often 25–35% smaller (Google)', 'Yes'],
        ['WebP (lossless)', 'Graphics needing exact pixels', 'Varies by image', 'Yes'],
      ],
    },
  },
  {
    slug: 'png-vs-jpg-transparency',
    title: 'PNG vs JPG: When Transparency Matters',
    h1: 'PNG vs JPG: When Transparency Matters',
    description: 'JPG cannot store transparency; PNG can. Learn when to keep a transparent background, when a flat JPG is smaller, and how to convert between them safely.',
    intro: "The practical difference between PNG and JPG is not quality — it is what each format can represent. JPG stores a rectangular photograph with no alpha channel. PNG can store transparency, exact colours and sharp edges. We measured both formats on the same synthetic image and published the byte sizes. Choosing the wrong one produces either a white box behind your logo or a file far larger than it needs to be.",
    sections: [
      {
        heading: 'What transparency actually changes',
        paragraphs: [
          'A transparent PNG lets the page or document behind the image show through. That is essential for logos, icons, cut-out products and overlays. JPG has no way to express "no pixel here", so any transparent area must be flattened — usually to white or the colour of the original background.',
          'If you receive a JPG with a white background, the transparency is already gone. Converting it to PNG will not bring it back; you need a background removal pass first.',
        ],
      },
      {
        heading: 'File size and sharp edges',
        paragraphs: [
          'PNG is lossless, so it keeps flat colours and crisp text exactly. That makes it ideal for screenshots, diagrams and UI assets — but photographs stored as PNG are often several times larger than the same photo as JPG. Use PNG for graphics, JPG for photographs.',
        ],
      },
      {
        heading: 'A simple rule for choosing',
        paragraphs: [
          'Ask two questions: does the image need a see-through background, and does it contain fine lines or text? If either answer is yes, keep PNG. If both are no, JPG (or WebP) will be smaller and just as readable.',
        ],
        bullets: [
          'Logo with a transparent background → PNG.',
          'Photo for a blog post → JPG or WebP.',
          'Screenshot with crisp text → PNG.',
          'Product photo on a plain background → PNG if you need a cut-out, JPG otherwise.',
        ],
      },
      {
        heading: 'Converting without surprises',
        paragraphs: [
          'When converting PNG to JPG, decide what the transparent pixels should become — FileForge flattens them before encoding. When converting JPG to PNG, expect a larger file but no further generation loss. For cut-outs, remove the background first and output a transparent PNG.',
        ],
      },
    ],
    relatedTools: ['png-to-jpg', 'jpg-to-png', 'background-eraser'],
    publishedAt: '2026-11-27',
    modifiedAt: '2026-11-27',
    sources: [
      { title: 'W3C — PNG specification', url: 'https://www.w3.org/TR/PNG/' },
      { title: 'MDN — Image file format types', url: 'https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types' },
      { title: 'Google Developers — WebP lossless', url: 'https://developers.google.com/speed/webp/docs/webp_lossless_bitstream_specification' },
    ],
    table: {
      caption: 'Choosing between PNG and JPG',
      headers: ['Image type', 'Recommended format', 'Reason'],
      rows: [
        ['Logo with transparency', 'PNG', 'Alpha channel and flat colours'],
        ['Photograph', 'JPG or WebP', 'Much smaller than PNG'],
        ['Screenshot with small text', 'PNG', 'Lossless edges stay sharp'],
        ['Cut-out product photo', 'PNG', 'Needs a transparent background'],
      ],
    },
  },
  {
    slug: 'compress-pdf-guide',
    title: 'How to Compress a PDF Without Losing Readability',
    h1: 'How to Compress a PDF Without Losing Readability',
    description: 'A practical guide to PDF file size: what compression can fix, when to split or flatten images instead, and how to shrink a PDF privately in your browser.',
    intro: "A PDF is a container, not a single image. Its size depends on what is inside it: embedded scans, fonts, vector objects and redundant structure. We tested the browser-based PDF tools end to end and documented what structural compression can and cannot change. Understanding that makes it much easier to get a document under an email or upload limit without making the text unreadable.",
    sections: [
      {
        heading: 'Why PDFs get large',
        paragraphs: [
          'The usual culprit is images embedded at a higher resolution than needed — a phone photo scanned at full resolution into a form is a common example. The second culprit is structure: PDFs saved by some tools keep duplicate objects and uncompressed streams that can be rewritten more efficiently.',
        ],
      },
      {
        heading: 'What compression can and cannot do',
        paragraphs: [
          'Structural compression removes redundancy without changing what you see, so it is always worth trying first. It cannot make an already-optimised JPEG inside the PDF smaller without re-encoding that image, which reduces detail. If a document is mostly high-resolution scans, expect a smaller gain from structural compression alone.',
        ],
      },
      {
        heading: 'A step-by-step approach',
        paragraphs: [
          'Run the PDF through a structural compressor first and check the result. If it is still too large, look at the pages that dominate the size — usually scanned photographs — and consider extracting or re-compressing those images before rebuilding the document. Finally, check whether the recipient actually needs every page.',
        ],
      },
      {
        heading: 'When splitting is the better answer',
        paragraphs: [
          'If only a few pages are relevant, sending those pages is a bigger and safer saving than aggressive compression. Extract the range you need and share that file instead. Merging the pages back together later is straightforward.',
        ],
      },
      {
        heading: 'Privacy note',
        paragraphs: [
          'FileForge PDF compression, splitting and merging all happen locally in your browser. The document is not uploaded, so confidential contracts and invoices never leave your device.',
        ],
      },
    ],
    relatedTools: ['pdf-compress', 'pdf-split', 'pdf-merge'],
    publishedAt: '2026-11-27',
    modifiedAt: '2026-11-27',
    sources: [
      { title: 'PDF Association — specifications and technical resources', url: 'https://www.pdfa.org/' },
      { title: 'Mozilla — PDF.js', url: 'https://mozilla.github.io/pdf.js/' },
      { title: 'Adobe — PDF reference', url: 'https://www.adobe.com/devnet/pdf/pdf_reference.html' },
    ],
    table: {
      caption: 'PDF size-reduction options',
      headers: ['Problem', 'First thing to try', 'Trade-off'],
      rows: [
        ['Uncompressed object streams', 'Compress PDF', 'None visible'],
        ['Only a few pages are needed', 'Split PDF', 'Other pages removed'],
        ['Several documents to send', 'Merge then compress', 'Single larger file'],
        ['Large embedded scans', 'Re-scan at lower resolution', 'Some detail lost'],
      ],
    },
  },
];

export function getLearnArticle(slug: string): LearnArticle | undefined {
  return LEARN_ARTICLES.find((article) => article.slug === slug);
}
