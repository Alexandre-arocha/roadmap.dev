'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  IconExternalLink,
  IconStar,
  IconChevronDown,
  IconChevronUp,
  IconBook,
  IconVideo,
  IconFileText,
  IconCode,
  IconBallpen,
  IconFlask,
  IconCheck,
} from '@tabler/icons-react';
import type { NoRoadmap } from '@/content/types';

const tipoIcone: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  curso: IconBook,
  doc: IconFileText,
  video: IconVideo,
  livro: IconBallpen,
  artigo: IconFileText,
  pratica: IconFlask,
};

const tipoCor: Record<string, string> = {
  curso: 'text-blue-500',
  doc: 'text-slate-500',
  video: 'text-red-500',
  livro: 'text-amber-500',
  artigo: 'text-purple-500',
  pratica: 'text-emerald-500',
};

const tipoLabel: Record<string, string> = {
  curso: 'Curso',
  doc: 'Documentação',
  video: 'Vídeo',
  livro: 'Livro',
  artigo: 'Artigo',
  pratica: 'Prática',
};

const idiomaLabel: Record<string, string> = {
  'pt-BR': 'PT-BR',
  en: 'EN',
  outro: 'Outro',
};

export function NoCard({
  no,
  isComplete = false,
  onToggle,
}: {
  no: NoRoadmap;
  isComplete?: boolean;
  onToggle?: (id: string) => void;
}) {
  const [aberto, setAberto] = useState(false);

  const gratuitos = no.recursos.filter((r) => r.gratuito).length;
  const ptbr = no.recursos.filter((r) => r.idioma === 'pt-BR').length;

  return (
    <Card
      className={`flex flex-col border-l-4 transition-all duration-200 ${
        isComplete
          ? 'border-l-emerald-500 bg-muted/40'
          : no.obrigatorio
            ? 'border-l-primary'
            : 'border-l-primary/30'
      } ${aberto ? 'shadow-md' : 'hover:shadow-sm'}`}
    >
      {/* ─── Cabeçalho sempre visível ─── */}
      <CardHeader
        className="cursor-pointer select-none pb-2"
        onClick={() => setAberto((v) => !v)}
        role="button"
        tabIndex={0}
        aria-expanded={aberto}
        onKeyDown={(e) => e.key === 'Enter' && setAberto((v) => !v)}
      >
        <div className="flex items-start justify-between gap-2">
          <CardTitle className={`flex items-center gap-1.5 text-sm font-medium leading-snug ${isComplete ? 'text-muted-foreground line-through' : ''}`}>
            {isComplete && (
              <IconCheck size={13} className="shrink-0 text-emerald-500" aria-label="concluído" />
            )}
            {no.titulo}
            {no.obrigatorio && !isComplete && (
              <IconStar size={13} className="shrink-0 text-amber-500" aria-label="obrigatório" />
            )}
          </CardTitle>
          {aberto ? (
            <IconChevronUp size={15} className="mt-0.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          ) : (
            <IconChevronDown size={15} className="mt-0.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          )}
        </div>

        <p className={`text-xs text-muted-foreground ${aberto ? '' : 'line-clamp-2'}`}>
          {no.descricao}
        </p>

        {!aberto && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium">
              <IconBook size={10} aria-hidden="true" />
              {no.recursos.length} recurso{no.recursos.length !== 1 ? 's' : ''}
            </span>
            {gratuitos > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-medium text-green-700 dark:bg-green-950 dark:text-green-400">
                <IconCheck size={10} aria-hidden="true" />
                {gratuitos} gratuito{gratuitos !== 1 ? 's' : ''}
              </span>
            )}
            {ptbr > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 px-2 py-0.5 text-[10px] font-medium text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400">
                🇧🇷 {ptbr} em PT-BR
              </span>
            )}
          </div>
        )}
      </CardHeader>

      {/* ─── Conteúdo expandido ─── */}
      {aberto && (
        <CardContent className="space-y-2 pt-0">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {no.obrigatorio ? (
              <Badge variant="default" className="text-xs">Obrigatório</Badge>
            ) : (
              <Badge variant="secondary" className="text-xs">Opcional</Badge>
            )}
            {gratuitos > 0 && (
              <Badge variant="outline" className="text-xs text-green-700 dark:text-green-400">
                {gratuitos} gratuito{gratuitos !== 1 ? 's' : ''}
              </Badge>
            )}
            {ptbr > 0 && (
              <Badge variant="outline" className="text-xs">
                🇧🇷 {ptbr} em PT-BR
              </Badge>
            )}
          </div>

          {onToggle && (
            <button
              onClick={() => onToggle(no.id)}
              className={`mb-1 flex w-full items-center justify-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                isComplete
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 dark:text-emerald-400'
                  : 'border-border bg-muted/50 text-muted-foreground hover:bg-muted'
              }`}
            >
              <IconCheck size={12} aria-hidden="true" />
              {isComplete ? 'Marcar como não concluído' : 'Marcar como concluído'}
            </button>
          )}

          <div className="space-y-2">
            {no.recursos.map((recurso, i) => {
              const Icon = tipoIcone[recurso.tipo] ?? IconCode;
              const cor = tipoCor[recurso.tipo] ?? 'text-muted-foreground';

              return (
                <a
                  key={i}
                  href={recurso.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-lg border bg-background p-3 transition-colors hover:bg-muted"
                >
                  <div className={`mt-0.5 shrink-0 ${cor}`}>
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium leading-snug group-hover:text-primary">
                      {recurso.titulo}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      <Badge variant="outline" className="h-4 px-1.5 text-[10px]">
                        {tipoLabel[recurso.tipo] ?? recurso.tipo}
                      </Badge>
                      <Badge variant="outline" className="h-4 px-1.5 text-[10px]">
                        {recurso.idioma ? (idiomaLabel[recurso.idioma] ?? recurso.idioma) : null}
                      </Badge>
                      {recurso.gratuito ? (
                        <Badge variant="secondary" className="h-4 px-1.5 text-[10px] text-green-700 dark:text-green-400">
                          Grátis
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="h-4 px-1.5 text-[10px] text-orange-600 dark:text-orange-400">
                          Pago
                        </Badge>
                      )}
                    </div>
                  </div>
                  <IconExternalLink
                    size={13}
                    className="mt-1 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
