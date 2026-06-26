import { areas, todasAsCarreiras } from '@/content/index';
import { AreaCard } from '@/components/area-card';
import { ContinuarSection } from '@/components/continuar-section';
import { IconSearch } from '@tabler/icons-react';
import Link from 'next/link';

export default function Home() {
  const totalCarreiras = areas.reduce((acc, a) => acc + a.carreiras.length, 0);
  const todasCarreiras = todasAsCarreiras();

  return (
    <>
      {/* Hero */}
      <section className="border-b bg-muted/30 py-16 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Trilhas de carreira em tech
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore {totalCarreiras} carreiras de tecnologia com roadmaps de estudo e certificações
            pensados para o mercado brasileiro.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/busca"
              className="inline-flex items-center gap-2 rounded-lg border bg-background px-4 py-2.5 text-sm font-medium shadow-sm hover:bg-muted"
            >
              <IconSearch size={16} aria-hidden="true" />
              Buscar carreiras e certificações
            </Link>
            <Link
              href="/certificacoes"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Ver catálogo de certificações
            </Link>
          </div>
        </div>
      </section>

      <ContinuarSection carreiras={todasCarreiras} />

      {/* Grade de áreas */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6" aria-labelledby="areas-heading">
        <h2 id="areas-heading" className="mb-6 text-xl font-semibold">
          Explore por área
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((area) => (
            <AreaCard key={area.slug} area={area} />
          ))}
        </div>
      </section>
    </>
  );
}
