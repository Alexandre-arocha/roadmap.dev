import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getArea, areas } from '@/content/index';
import { CarreiraCard } from '@/components/carreira-card';
import { Separator } from '@/components/ui/separator';
import {
  IconCode,
  IconChartDots,
  IconServer,
  IconShieldLock,
  IconCheckbox,
  IconPalette,
  IconUsers,
  IconCpu,
} from '@tabler/icons-react';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconeMap: Record<string, React.ComponentType<any>> = {
  code: IconCode,
  'chart-dots': IconChartDots,
  server: IconServer,
  'shield-lock': IconShieldLock,
  checkbox: IconCheckbox,
  palette: IconPalette,
  users: IconUsers,
  cpu: IconCpu,
};

export async function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  return {
    title: area.nome,
    description: area.descricao,
    openGraph: {
      title: area.nome,
      description: area.descricao,
      url: `https://roadmap.dev.br/area/${slug}`,
    },
  };
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const Icon = iconeMap[area.icone] ?? IconCode;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://roadmap.dev.br' },
      { '@type': 'ListItem', position: 2, name: area.nome, item: `https://roadmap.dev.br/area/${area.slug}` },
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
        <span className="text-foreground">{area.nome}</span>
      </nav>

      {/* Header */}
      <header className="mb-8 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon size={26} aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{area.nome}</h1>
          <p className="mt-1 text-muted-foreground">{area.descricao}</p>
        </div>
      </header>

      <Separator className="mb-8" />

      {/* Carreiras */}
      <section aria-labelledby="carreiras-heading">
        <h2 id="carreiras-heading" className="mb-4 text-lg font-semibold">
          {area.carreiras.length} carreira{area.carreiras.length !== 1 ? 's' : ''} nesta área
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {area.carreiras.map((carreira) => (
            <CarreiraCard key={carreira.slug} carreira={carreira} />
          ))}
        </div>
      </section>
    </div>
  );
}
