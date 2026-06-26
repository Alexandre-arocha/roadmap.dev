'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import type { Carreira } from '@/content/types';

type CarreiraComMeta = Carreira & { areaSlug: string; areaNome: string };

const demandaLabel: Record<string, string> = {
  alta: 'Alta demanda',
  media: 'Demanda média',
  nicho: 'Nicho',
};

const demandaVariant: Record<string, 'default' | 'secondary' | 'outline'> = {
  alta: 'default',
  media: 'secondary',
  nicho: 'outline',
};

const NENHUMA = '__nenhuma__';

function salariosCarreira(c: Carreira) {
  if (c.salarioBR) {
    return {
      junior: c.salarioBR.junior ?? '—',
      pleno: c.salarioBR.pleno ?? '—',
      senior: c.salarioBR.senior ?? '—',
    };
  }
  if (c.faixaSalarialBR) {
    return { junior: c.faixaSalarialBR, pleno: '—', senior: '—' };
  }
  return null;
}

function Cell({ children, muted }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <td className={`border border-border px-4 py-3 text-sm ${muted ? 'text-muted-foreground' : ''}`}>
      {children}
    </td>
  );
}

function RowLabel({ children }: { children: React.ReactNode }) {
  return (
    <td className="border border-border px-4 py-3 text-sm font-medium text-muted-foreground whitespace-nowrap bg-muted/30">
      {children}
    </td>
  );
}

export function ComparacaoClient({ carreiras }: { carreiras: CarreiraComMeta[] }) {
  const params = useSearchParams();
  const router = useRouter();

  const slugA = params.get('a') ?? NENHUMA;
  const slugB = params.get('b') ?? NENHUMA;
  const slugC = params.get('c') ?? NENHUMA;

  const bySlug = Object.fromEntries(carreiras.map((c) => [c.slug, c]));

  const carreiraA = slugA !== NENHUMA ? bySlug[slugA] : null;
  const carreiraB = slugB !== NENHUMA ? bySlug[slugB] : null;
  const carreiraC = slugC !== NENHUMA ? bySlug[slugC] : null;

  function updateUrl(key: 'a' | 'b' | 'c', value: string) {
    const sp = new URLSearchParams(params.toString());
    if (value === NENHUMA) {
      sp.delete(key);
    } else {
      sp.set(key, value);
    }
    router.replace(`/comparar?${sp.toString()}`);
  }

  const slots: [string, 'a' | 'b' | 'c', CarreiraComMeta | null][] = [
    [slugA, 'a', carreiraA],
    [slugB, 'b', carreiraB],
    [slugC, 'c', carreiraC],
  ];

  const hasAny = carreiraA || carreiraB || carreiraC;

  return (
    <div className="space-y-8">
      {/* Selectors */}
      <div className="grid gap-4 sm:grid-cols-3">
        {slots.map(([slug, key]) => (
          <div key={key} className="space-y-1.5">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Carreira {key.toUpperCase()}
            </p>
            <Select value={slug} onValueChange={(v) => v && updateUrl(key, v)}>
              <SelectTrigger className="w-full" aria-label={`Selecionar carreira ${key.toUpperCase()}`}>
                <SelectValue placeholder="Selecionar carreira..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NENHUMA}>— Nenhuma —</SelectItem>
                <Separator className="my-1" />
                {carreiras.map((c) => (
                  <SelectItem key={c.slug} value={c.slug}>
                    {c.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}
      </div>

      {/* Comparison table */}
      {hasAny ? (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th className="border border-border bg-muted/30 px-4 py-3 text-sm font-semibold text-muted-foreground w-36">
                  —
                </th>
                {slots.map(([, key, c]) => (
                  <th key={key} className="border border-border bg-muted/30 px-4 py-3 text-sm font-semibold">
                    {c ? c.nome : <span className="text-muted-foreground">—</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Área */}
              <tr>
                <RowLabel>Área</RowLabel>
                {slots.map(([, key, c]) => (
                  <Cell key={key} muted={!c}>
                    {c ? (
                      <a href={`/area/${c.areaSlug}`} className="hover:underline">
                        {c.areaNome}
                      </a>
                    ) : '—'}
                  </Cell>
                ))}
              </tr>

              {/* Demanda */}
              <tr>
                <RowLabel>Demanda</RowLabel>
                {slots.map(([, key, c]) => (
                  <Cell key={key} muted={!c}>
                    {c ? (
                      <Badge variant={demandaVariant[c.demanda]} className="text-xs">
                        {demandaLabel[c.demanda]}
                      </Badge>
                    ) : '—'}
                  </Cell>
                ))}
              </tr>

              {/* Salário Júnior */}
              <tr>
                <RowLabel>Salário Júnior</RowLabel>
                {slots.map(([, key, c]) => {
                  const sal = c ? salariosCarreira(c) : null;
                  return <Cell key={key} muted={!sal}>{sal ? sal.junior : '—'}</Cell>;
                })}
              </tr>

              {/* Salário Pleno */}
              <tr>
                <RowLabel>Salário Pleno</RowLabel>
                {slots.map(([, key, c]) => {
                  const sal = c ? salariosCarreira(c) : null;
                  return <Cell key={key} muted={!sal}>{sal ? sal.pleno : '—'}</Cell>;
                })}
              </tr>

              {/* Salário Sênior */}
              <tr>
                <RowLabel>Salário Sênior</RowLabel>
                {slots.map(([, key, c]) => {
                  const sal = c ? salariosCarreira(c) : null;
                  return <Cell key={key} muted={!sal}>{sal ? sal.senior : '—'}</Cell>;
                })}
              </tr>

              {/* Tempo estimado */}
              <tr>
                <RowLabel>Tempo estimado</RowLabel>
                {slots.map(([, key, c]) => (
                  <Cell key={key} muted={!c?.tempoEstimado?.total}>
                    {c?.tempoEstimado?.total ?? '—'}
                  </Cell>
                ))}
              </tr>

              {/* Total de nós */}
              <tr>
                <RowLabel>Nós no roadmap</RowLabel>
                {slots.map(([, key, c]) => (
                  <Cell key={key} muted={!c}>
                    {c ? c.roadmap.length : '—'}
                  </Cell>
                ))}
              </tr>

              {/* Total de certificações */}
              <tr>
                <RowLabel>Certificações</RowLabel>
                {slots.map(([, key, c]) => (
                  <Cell key={key} muted={!c}>
                    {c ? c.certificacoes.length : '—'}
                  </Cell>
                ))}
              </tr>

              {/* Link para roadmap */}
              <tr>
                <RowLabel>Ver roadmap</RowLabel>
                {slots.map(([, key, c]) => (
                  <Cell key={key} muted={!c}>
                    {c ? (
                      <a
                        href={`/carreira/${c.slug}`}
                        className="text-primary hover:underline text-sm"
                      >
                        Ver trilha →
                      </a>
                    ) : '—'}
                  </Cell>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <p className="py-16 text-center text-muted-foreground">
          Selecione ao menos uma carreira acima para iniciar a comparação.
        </p>
      )}
    </div>
  );
}
