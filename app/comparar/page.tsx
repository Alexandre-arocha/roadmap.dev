import { Suspense } from 'react';
import type { Metadata } from 'next';
import { todasAsCarreiras } from '@/content/index';
import { ComparacaoClient } from './comparacao-client';

export const metadata: Metadata = {
  title: 'Comparar Carreiras',
  description: 'Compare salários, demanda e roadmaps de até 3 carreiras de tecnologia lado a lado.',
};

export default function CompararPage() {
  const carreiras = todasAsCarreiras();
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Comparar Carreiras</h1>
        <p className="mt-2 text-muted-foreground">
          Escolha até 3 carreiras para comparar salários, demanda e estrutura do roadmap.
        </p>
      </header>
      <Suspense fallback={<div className="py-16 text-center text-muted-foreground">Carregando...</div>}>
        <ComparacaoClient carreiras={carreiras} />
      </Suspense>
    </div>
  );
}
