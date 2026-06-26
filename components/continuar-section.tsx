'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { IconArrowRight } from '@tabler/icons-react';
import type { Carreira } from '@/content/types';

const STORAGE_KEY = 'roadmap-progress';

function readProgress(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

interface CarreiraComArea extends Carreira {
  areaSlug: string;
  areaNome: string;
}

export function ContinuarSection({ carreiras }: { carreiras: CarreiraComArea[] }) {
  const [inProgress, setInProgress] = useState<{ carreira: CarreiraComArea; completed: number; total: number }[]>([]);

  useEffect(() => {
    const progress = readProgress();
    const results = carreiras
      .map((carreira) => {
        const total = carreira.roadmap.length;
        const completed = carreira.roadmap.filter((n) => progress[n.id] === true).length;
        return { carreira, completed, total };
      })
      .filter(({ completed, total }) => completed > 0 && completed < total)
      .sort((a, b) => b.completed / b.total - a.completed / a.total)
      .slice(0, 2);

    setInProgress(results);
  }, [carreiras]);

  if (inProgress.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-2 pt-8 sm:px-6" aria-labelledby="continuar-heading">
      <h2 id="continuar-heading" className="mb-4 text-lg font-semibold">
        Continuar de onde parou
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {inProgress.map(({ carreira, completed, total }) => {
          const pct = Math.round((completed / total) * 100);
          return (
            <Link key={carreira.slug} href={`/carreira/${carreira.slug}`} className="group block">
              <Card className="transition-shadow hover:shadow-md">
                <CardContent className="p-4">
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs text-muted-foreground">{carreira.areaNome}</p>
                      <p className="font-medium leading-snug group-hover:text-primary">
                        {carreira.nome}
                      </p>
                    </div>
                    <IconArrowRight
                      size={16}
                      className="mt-1 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{completed} de {total} concluídos</span>
                      <Badge variant="outline" className="text-[10px]">{pct}%</Badge>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
