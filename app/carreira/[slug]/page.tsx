import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getCarreira, todasAsCarreiras } from '@/content/index';
import { RoadmapTimeline } from '@/components/roadmap-timeline';
import { CertCard } from '@/components/cert-card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { MercadoBR } from '@/components/mercado-br';
import { FaqSection } from '@/components/faq-section';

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

export async function generateStaticParams() {
  return todasAsCarreiras().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = getCarreira(slug);
  if (!result) return {};
  const { carreira } = result;
  return {
    title: carreira.nome,
    description: carreira.resumo,
    openGraph: {
      type: 'article',
      title: carreira.nome,
      description: carreira.resumo,
      url: `https://roadmap.dev.br/carreira/${slug}`,
    },
  };
}

export default async function CarreiraPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = getCarreira(slug);
  if (!result) notFound();

  const { carreira, area } = result;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://roadmap.dev.br' },
      { '@type': 'ListItem', position: 2, name: area.nome, item: `https://roadmap.dev.br/area/${area.slug}` },
      { '@type': 'ListItem', position: 3, name: carreira.nome, item: `https://roadmap.dev.br/carreira/${carreira.slug}` },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-muted-foreground" aria-label="Navegação">
        <a href="/" className="hover:text-foreground">
          Início
        </a>
        {' / '}
        <a href={`/area/${area.slug}`} className="hover:text-foreground">
          {area.nome}
        </a>
        {' / '}
        <span className="text-foreground">{carreira.nome}</span>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Badge variant={demandaVariant[carreira.demanda]}>
            {demandaLabel[carreira.demanda]}
          </Badge>
          {carreira.faixaSalarialBR && !carreira.salarioBR && (
            <Badge variant="outline">{carreira.faixaSalarialBR}</Badge>
          )}
          <a
            href={`/comparar?a=${carreira.slug}`}
            className="ml-auto text-xs text-muted-foreground hover:text-foreground hover:underline"
          >
            Comparar esta carreira →
          </a>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{carreira.nome}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{carreira.resumo}</p>
      </header>

      {/* Mercado no Brasil */}
      {(carreira.salarioBR || carreira.linksVagas || carreira.tempoEstimado) && (
        <>
          <MercadoBR carreira={carreira} />
          <Separator className="my-8" />
        </>
      )}

      {!(carreira.salarioBR || carreira.linksVagas || carreira.tempoEstimado) && (
        <Separator className="mb-8" />
      )}

      {/* Roadmap */}
      <section aria-labelledby="roadmap-heading">
        <h2 id="roadmap-heading" className="sr-only">
          Roadmap de {carreira.nome}
        </h2>
        <RoadmapTimeline carreira={carreira} />
      </section>

      {/* Certificações — visão geral */}
      {carreira.certificacoes.length > 0 && (
        <>
          <Separator className="my-10" />
          <section aria-labelledby="certs-heading">
            <h2 id="certs-heading" className="mb-4 text-xl font-semibold">
              Certificações desta trilha
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {carreira.certificacoes.map((cert, i) => (
                <CertCard key={i} cert={cert} />
              ))}
            </div>
          </section>
        </>
      )}

      {/* Perguntas Frequentes */}
      {carreira.faq && carreira.faq.length > 0 && (
        <>
          <Separator className="my-10" />
          <FaqSection faq={carreira.faq} />
        </>
      )}
    </div>
  );
}
