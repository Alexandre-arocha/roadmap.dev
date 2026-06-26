import { ImageResponse } from 'next/og';
import { todasAsCarreiras } from '@/content/index';

export const alt = 'roadmap.dev.br — Trilhas de carreira em tech para o Brasil';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  const total = todasAsCarreiras().length;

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
        {/* Accent bar */}
        <div
          style={{
            width: '64px',
            height: '6px',
            background: '#22c55e',
            borderRadius: '3px',
            marginBottom: '40px',
          }}
        />
        {/* Title */}
        <div
          style={{
            fontSize: '72px',
            fontWeight: '700',
            color: '#fafafa',
            lineHeight: '1.1',
            marginBottom: '24px',
          }}
        >
          roadmap.dev.br
        </div>
        {/* Subtitle */}
        <div
          style={{
            fontSize: '32px',
            color: '#a1a1aa',
            lineHeight: '1.4',
            maxWidth: '800px',
            marginBottom: '48px',
          }}
        >
          Trilhas de carreira em tech para o mercado brasileiro
        </div>
        {/* Stats */}
        <div style={{ display: 'flex', gap: '32px' }}>
          {[
            [`${total}`, 'carreiras'],
            ['8', 'áreas'],
            ['100%', 'PT-BR'],
          ].map(([value, label]) => (
            <div
              key={label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                background: '#18181b',
                border: '1px solid #27272a',
                borderRadius: '12px',
                padding: '16px 28px',
              }}
            >
              <span style={{ fontSize: '28px', fontWeight: '700', color: '#22c55e' }}>
                {value}
              </span>
              <span style={{ fontSize: '16px', color: '#71717a', marginTop: '4px' }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
