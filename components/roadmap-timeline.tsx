'use client';

import { NoCard } from '@/components/no-card';
import { CertBadge } from '@/components/cert-card';
import { Separator } from '@/components/ui/separator';
import { useProgress } from '@/lib/use-progress';
import type { Carreira, Etapa } from '@/content/types';

const etapaConfig: Record<Etapa, { label: string; cor: string }> = {
  fundamentos: { label: '1. Fundamentos', cor: 'border-blue-400 dark:border-blue-600' },
  ferramentas: { label: '2. Ferramentas', cor: 'border-violet-400 dark:border-violet-600' },
  especializacao: { label: '3. Especialização', cor: 'border-emerald-400 dark:border-emerald-600' },
};

const etapas: Etapa[] = ['fundamentos', 'ferramentas', 'especializacao'];

export function RoadmapTimeline({ carreira }: { carreira: Carreira }) {
  const { isComplete, toggleNode, completedCount } = useProgress();

  const totalNos = carreira.roadmap.length;
  const completed = completedCount(carreira.roadmap.map((n) => n.id));
  const pct = totalNos > 0 ? Math.round((completed / totalNos) * 100) : 0;

  return (
    <div className="space-y-10">
      {/* Progress bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {completed} de {totalNos} etapas concluídas
          </span>
          <span className="font-medium">{pct}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {etapas.map((etapa) => {
        const nos = carreira.roadmap.filter((n) => n.etapa === etapa);
        const certs = carreira.certificacoes.filter((c) => c.etapa === etapa);
        if (nos.length === 0 && certs.length === 0) return null;

        const config = etapaConfig[etapa];

        return (
          <section key={etapa} aria-labelledby={`etapa-${etapa}`}>
            <div className={`mb-4 border-l-4 pl-3 ${config.cor}`}>
              <h2
                id={`etapa-${etapa}`}
                className="text-lg font-semibold tracking-tight"
              >
                {config.label}
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {nos.map((no) => (
                <NoCard
                  key={no.id}
                  no={no}
                  isComplete={isComplete(no.id)}
                  onToggle={toggleNode}
                />
              ))}
            </div>

            {certs.length > 0 && (
              <>
                <Separator className="my-4" />
                <div className="space-y-2">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Certificações desta etapa
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {certs.map((cert, i) => (
                      <CertBadge key={i} cert={cert} />
                    ))}
                  </div>
                </div>
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
