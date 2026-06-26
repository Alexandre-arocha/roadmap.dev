import type { Metadata } from 'next';
import { todasAsCarreiras, todasAsCertificacoes, areas } from '@/content/index';
import { BuscaClient } from './busca-client';

export const metadata: Metadata = {
  title: 'Buscar',
  description: 'Busque carreiras, roadmaps e certificações de tecnologia.',
};

export default function BuscaPage() {
  const carreiras = todasAsCarreiras();
  const certs = todasAsCertificacoes();
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Buscar</h1>
        <p className="mt-2 text-muted-foreground">
          Encontre carreiras, certificações e recursos de estudo.
        </p>
      </header>
      <BuscaClient carreiras={carreiras} certs={certs} areas={areas} />
    </div>
  );
}
