'use client';

import type { Carreira } from '@/content/types';
import { Badge } from '@/components/ui/badge';

interface Props {
  carreira: Carreira;
}

const nivelLabel: Record<string, string> = {
  junior: 'Júnior',
  pleno: 'Pleno',
  senior: 'Sênior',
};

const nivelColor: Record<string, string> = {
  junior: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800',
  pleno: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800',
  senior: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800',
};

export function MercadoBR({ carreira }: Props) {
  const { salarioBR, linksVagas, tempoEstimado } = carreira;

  return (
    <section aria-labelledby="mercado-heading" className="rounded-xl border bg-card p-6">
      <h2 id="mercado-heading" className="mb-4 text-xl font-semibold">
        Mercado no Brasil
      </h2>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Faixas salariais */}
        {salarioBR && (
          <div>
            <h3 className="mb-3 text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Faixa salarial
            </h3>
            <div className="space-y-2">
              {(['junior', 'pleno', 'senior'] as const).map((nivel) => {
                const valor = salarioBR[nivel];
                if (!valor) return null;
                return (
                  <div
                    key={nivel}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-sm ${nivelColor[nivel]}`}
                  >
                    <span className="font-medium">{nivelLabel[nivel]}</span>
                    <span className="font-mono">{valor}</span>
                  </div>
                );
              })}
            </div>
            {(salarioBR.fonte || salarioBR.observacao) && (
              <p className="mt-2 text-xs text-muted-foreground">
                {salarioBR.observacao && <span>{salarioBR.observacao}. </span>}
                {salarioBR.fonte && <span>Fonte: {salarioBR.fonte}</span>}
                {salarioBR.atualizadoEm && <span> ({salarioBR.atualizadoEm})</span>}
              </p>
            )}
          </div>
        )}

        {/* Tempo estimado + vagas */}
        <div className="space-y-4">
          {tempoEstimado && (
            <div>
              <h3 className="mb-2 text-sm font-medium text-muted-foreground uppercase tracking-wide">
                Tempo estimado
              </h3>
              {tempoEstimado.total && (
                <p className="mb-2 text-sm font-medium">{tempoEstimado.total}</p>
              )}
              {tempoEstimado.porFase && (
                <div className="space-y-1">
                  {tempoEstimado.porFase.iniciante && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Iniciante</span>
                      <span>{tempoEstimado.porFase.iniciante}</span>
                    </div>
                  )}
                  {tempoEstimado.porFase.intermediario && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Intermediário</span>
                      <span>{tempoEstimado.porFase.intermediario}</span>
                    </div>
                  )}
                  {tempoEstimado.porFase.avancado && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Avançado</span>
                      <span>{tempoEstimado.porFase.avancado}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {linksVagas && linksVagas.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-medium text-muted-foreground uppercase tracking-wide">
                Ver vagas
              </h3>
              <div className="flex flex-wrap gap-2">
                {linksVagas.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border bg-background px-3 py-1.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    {link.plataforma}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="opacity-60"
                      aria-hidden="true"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
