import { CATEGORIES, TOOLS } from '@/lib/tools';
import { getToolSeo } from '@/lib/tools';
import { LEARN_ARTICLES } from '@/lib/learn';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [
    '# FileForge',
    '',
    '> Free online file converter with 33 tools for images, PDFs, documents, video and audio. Most conversions run locally in the browser, so files are not uploaded. No signup, no watermarks, 50MB maximum per file.',
    '',
    'FileForge is a free file-conversion website built with Next.js. Image, PDF, text and video conversions run in the visitor browser using Canvas, PDF.js, pdf-lib and FFmpeg WebAssembly. Word, Excel, PowerPoint and audio conversions are sent over HTTPS to Convert.FAST, or to CloudConvert when configured, and are not retained by FileForge.',
    '',
    '## Key facts',
    '',
    `- ${TOOLS.length} conversion tools across 5 categories.`,
    '- Maximum file size: 50MB per file.',
    '- No registration, no watermark, no subscription.',
    '- Image, PDF, text and video tools process files client-side.',
    `- Privacy policy: ${siteUrl('/privacy')}`,
    `- Editorial approach: ${siteUrl('/about')}`,
    `- Sitemap: ${siteUrl('/sitemap.xml')}`,
    '',
    '## Category pages',
    '',
    ...CATEGORIES.map((c) => `- [${c.name}](${siteUrl(`/tools/${c.slug}`)}): ${c.description}`),
    '',
    '## Tool pages',
    '',
    ...TOOLS.map((t) => `- [${t.name}](${siteUrl(`/tools/${t.id}`)}): ${getToolSeo(t).description}`),
    '',
    '## Guides',
    '',
    `- [All guides](${siteUrl('/learn')}): format-choice and file-size guides written by the FileForge team.`,
    `- [Measured format benchmark](${siteUrl('/benchmarks')}): reproducible PNG, JPG and WebP byte-size measurements with method.`,
    ...LEARN_ARTICLES.map((a) => `- [${a.title}](${siteUrl(`/learn/${a.slug}`)}): ${a.description}`),
    '',
    '## Optional',
    '',
    'Machine-readable Markdown versions of each tool page:',
    '',
    ...TOOLS.map((t) => `- [${t.name} (Markdown)](${siteUrl(`/tools/${t.id}/page.md`)})`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=86400',
    },
  });
}
