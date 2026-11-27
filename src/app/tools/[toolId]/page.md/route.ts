import { getToolById, getToolSeo, TOOLS } from '@/lib/tools';
import { siteUrl } from '@/lib/site';

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ toolId: tool.id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ toolId: string }> }) {
  const { toolId } = await params;
  const tool = getToolById(toolId);
  if (!tool) return new Response('Not found', { status: 404 });

  const seo = getToolSeo(tool);
  const md = [
    `# ${seo.h1}`,
    '',
    `> ${seo.description}`,
    '',
    seo.intro,
    '',
    `Canonical: ${siteUrl(`/tools/${tool.id}`)}`,
    '',
    `Primary keyword: ${seo.primaryKeyword}`,
    '',
    '## How to use it',
    '',
    ...seo.steps.map((s, i) => `${i + 1}. **${s.name}** — ${s.text}`),
    '',
    '## Benefits',
    '',
    ...seo.benefits.map((b) => `- **${b.title}**: ${b.text}`),
    '',
    '## Common uses',
    '',
    ...seo.useCases.map((u) => `- ${u}`),
    '',
    `## ${seo.detail.title}`,
    '',
    seo.detail.text,
    '',
    '## Frequently asked questions',
    '',
    ...seo.faqs.map((f) => `### ${f.question}\n\n${f.answer}\n`),
    '',
    `Reviewed: 2026-11-27`,
    '',
  ].join('\n');

  return new Response(md, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=86400',
    },
  });
}
