import type { Metadata } from 'next';
import { todasAsCertificacoes } from '@/content/index';
import { CertificacoesClient } from './certificacoes-client';

export const metadata: Metadata = {
  title: 'Certificações',
  description:
    'Catálogo completo de certificações de tecnologia reconhecidas no mercado brasileiro, com filtros por provedor, nível, área e custo.',
};

export default function CertificacoesPage() {
  const certs = todasAsCertificacoes();
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Catálogo de certificações</h1>
        <p className="mt-2 text-muted-foreground">
          {certs.length} certificações mapeadas para o mercado de tecnologia.
        </p>
      </header>
      <CertificacoesClient certs={certs} />
    </div>
  );
}
