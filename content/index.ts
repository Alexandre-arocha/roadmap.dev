import { desenvolvimento } from '@/content/areas/desenvolvimento';
import { dadosIA } from '@/content/areas/dados-ia';
import { infraCloud } from '@/content/areas/infra-cloud';
import { seguranca } from '@/content/areas/seguranca';
import { qa } from '@/content/areas/qa';
import { designProduto } from '@/content/areas/design-produto';
import { gestao } from '@/content/areas/gestao';
import { nichos } from '@/content/areas/nichos';
import type { Area, Carreira, Certificacao } from '@/content/types';

export const areas: Area[] = [
  desenvolvimento,
  dadosIA,
  infraCloud,
  seguranca,
  qa,
  designProduto,
  gestao,
  nichos,
];

export function getArea(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}

export function getCarreira(slug: string): { carreira: Carreira; area: Area } | undefined {
  for (const area of areas) {
    const carreira = area.carreiras.find((c) => c.slug === slug);
    if (carreira) return { carreira, area };
  }
  return undefined;
}

export function todasAsCarreiras(): Array<Carreira & { areaSlug: string; areaNome: string }> {
  return areas.flatMap((area) =>
    area.carreiras.map((c) => ({ ...c, areaSlug: area.slug, areaNome: area.nome }))
  );
}

export function todasAsCertificacoes(): Array<
  Certificacao & { carreiraSlug: string; carreiraNome: string; areaSlug: string }
> {
  return areas.flatMap((area) =>
    area.carreiras.flatMap((carreira) =>
      carreira.certificacoes.map((cert) => ({
        ...cert,
        carreiraSlug: carreira.slug,
        carreiraNome: carreira.nome,
        areaSlug: area.slug,
      }))
    )
  );
}
