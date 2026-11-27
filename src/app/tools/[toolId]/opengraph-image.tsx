import { ImageResponse } from 'next/og';
import { notFound } from 'next/navigation';
import { getToolById, getToolSeo, TOOLS } from '@/lib/tools';

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ toolId: tool.id }));
}

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'FileForge online file converter';

/** Per-tool social preview so each page has its own share identity. */
export default async function ToolOpenGraphImage({ params }: { params: Promise<{ toolId: string }> }) {
  const { toolId } = await params;
  const tool = getToolById(toolId);
  if (!tool) notFound();

  const seo = getToolSeo(tool);
  const formats = `${tool.inputFormats.map((f) => f.toUpperCase()).join(' / ')} → ${tool.outputFormat.toUpperCase()}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: 'linear-gradient(135deg, #f8f6f3 0%, #e8f6f7 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              background: 'linear-gradient(135deg, #06b6d4, #7c3aed)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            F
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, color: '#1a1a1e' }}>FileForge</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, color: '#0f172a', maxWidth: 1000 }}>
            {tool.name}
          </div>
          <div style={{ fontSize: 32, color: '#0e7490' }}>{formats}</div>
          <div style={{ fontSize: 26, color: '#4b5563', maxWidth: 1000, lineHeight: 1.35 }}>
            {seo.description}
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 24, color: '#64748b' }}>
          Free · Private · No signup
        </div>
      </div>
    ),
    size,
  );
}
