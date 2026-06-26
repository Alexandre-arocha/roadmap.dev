import { ImageResponse } from 'next/og';
import { getCarreira } from '@/content/index';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const demandaLabel: Record<string, string> = {
  alta: 'Alta demanda',
  media: 'Demanda média',
  nicho: 'Nicho',
};

const demandaColor: Record<string, string> = {
  alta: '#22c55e',
  media: '#a78bfa',
  nicho: '#71717a',
};

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = getCarreira(slug);

  const nome = result?.carreira.nome ?? 'Carreira';
  const resumo = result?.carreira.resumo ?? '';
  const areaNome = result?.area.nome ?? '';
  const demanda = result?.carreira.demanda ?? 'media';
  const salario = result?.carreira.salarioBR
    ? `R$ ${result.carreira.salarioBR.junior} – ${result.carreira.salarioBR.senior}`
    : result?.carreira.faixaSalarialBR ?? '';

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
        {/* Label + area */}
        <div
          style={{
            fontSize: '18px',
            color: '#71717a',
            marginBottom: '20px',
          }}
        >
          <span style={{ color: '#22c55e', fontWeight: '600' }}>roadmap.dev.br</span>
          {areaNome ? ` · ${areaNome}` : ''}
        </div>
        {/* Career name */}
        <div
          style={{
            fontSize: nome.length > 24 ? '52px' : '64px',
            fontWeight: '700',
            color: '#fafafa',
            lineHeight: '1.1',
            marginBottom: '24px',
            maxWidth: '900px',
          }}
        >
          {nome}
        </div>
        {/* Resumo */}
        <div
          style={{
            fontSize: '26px',
            color: '#a1a1aa',
            lineHeight: '1.4',
            maxWidth: '900px',
            marginBottom: '48px',
          }}
        >
          {resumo.length > 120 ? resumo.slice(0, 117) + '…' : resumo}
        </div>
        {/* Badges */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: '#18181b',
              border: `1px solid ${demandaColor[demanda]}40`,
              borderRadius: '100px',
              padding: '10px 20px',
              fontSize: '18px',
              color: demandaColor[demanda],
              fontWeight: '600',
            }}
          >
            {demandaLabel[demanda]}
          </div>
          {salario && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                background: '#18181b',
                border: '1px solid #27272a',
                borderRadius: '100px',
                padding: '10px 20px',
                fontSize: '18px',
                color: '#a1a1aa',
              }}
            >
              {salario}
            </div>
          )}
        </div>
      </div>
    ),
    { ...size },
  );
}
