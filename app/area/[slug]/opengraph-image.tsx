import { ImageResponse } from 'next/og';
import { getArea } from '@/content/index';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = getArea(slug);

  const nome = area?.nome ?? 'Área';
  const descricao = area?.descricao ?? '';
  const totalCarreiras = area?.carreiras.length ?? 0;

  return new ImageResponse(
    (
      <div
        style={{
          background: '#09090b',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Label */}
        <div
          style={{
            fontSize: '18px',
            color: '#22c55e',
            fontWeight: '600',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '20px',
          }}
        >
          roadmap.dev.br · Área
        </div>
        {/* Area name */}
        <div
          style={{
            fontSize: '64px',
            fontWeight: '700',
            color: '#fafafa',
            lineHeight: '1.1',
            marginBottom: '24px',
            maxWidth: '900px',
          }}
        >
          {nome}
        </div>
        {/* Description */}
        <div
          style={{
            fontSize: '28px',
            color: '#a1a1aa',
            lineHeight: '1.4',
            maxWidth: '900px',
            marginBottom: '48px',
          }}
        >
          {descricao}
        </div>
        {/* Career count */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: '#18181b',
            border: '1px solid #27272a',
            borderRadius: '100px',
            padding: '12px 24px',
          }}
        >
          <span style={{ fontSize: '20px', color: '#22c55e', fontWeight: '700' }}>
            {totalCarreiras}
          </span>
          <span style={{ fontSize: '20px', color: '#71717a' }}>
            {totalCarreiras === 1 ? 'carreira' : 'carreiras'} disponíveis
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
