'use client';

import { useState, useMemo } from 'react';
import { CertCard } from '@/components/cert-card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { IconSearch, IconX } from '@tabler/icons-react';
import type { Certificacao } from '@/content/types';

type CertComMeta = Certificacao & {
  carreiraSlug: string;
  carreiraNome: string;
  areaSlug: string;
};

const nivelOptions = ['todos', 'iniciante', 'associate', 'profissional', 'expert'] as const;
const formatoOptions = ['todos', 'prova', 'curso-certificado', 'projeto'] as const;
const etapaOptions = ['todos', 'fundamentos', 'ferramentas', 'especializacao'] as const;

const nivelLabel: Record<string, string> = {
  todos: 'Todos os níveis',
  iniciante: 'Iniciante',
  associate: 'Associate',
  profissional: 'Profissional',
  expert: 'Expert',
};

const formatoLabel: Record<string, string> = {
  todos: 'Todos os formatos',
  prova: 'Prova',
  'curso-certificado': 'Curso + certificado',
  projeto: 'Projeto',
};

const etapaLabel: Record<string, string> = {
  todos: 'Todas as etapas',
  fundamentos: 'Fundamentos',
  ferramentas: 'Ferramentas',
  especializacao: 'Especialização',
};

export function CertificacoesClient({ certs }: { certs: CertComMeta[] }) {
  const [busca, setBusca] = useState('');
  const [nivel, setNivel] = useState<string>('todos');
  const [formato, setFormato] = useState<string>('todos');
  const [etapa, setEtapa] = useState<string>('todos');
  const [apenasGratuitas, setApenasGratuitas] = useState(false);

  const filtradas = useMemo(() => {
    return certs.filter((c) => {
      if (
        busca &&
        !c.nome.toLowerCase().includes(busca.toLowerCase()) &&
        !c.provedor.toLowerCase().includes(busca.toLowerCase()) &&
        !c.carreiraNome.toLowerCase().includes(busca.toLowerCase())
      ) {
        return false;
      }
      if (nivel !== 'todos' && c.nivel !== nivel) return false;
      if (formato !== 'todos' && c.formato !== formato) return false;
      if (etapa !== 'todos' && c.etapa !== etapa) return false;
      if (apenasGratuitas && c.custoUSD !== 0) return false;
      return true;
    });
  }, [certs, busca, nivel, formato, etapa, apenasGratuitas]);

  const hasFilters = busca || nivel !== 'todos' || formato !== 'todos' || etapa !== 'todos' || apenasGratuitas;

  function limparFiltros() {
    setBusca('');
    setNivel('todos');
    setFormato('todos');
    setEtapa('todos');
    setApenasGratuitas(false);
  }

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="relative sm:w-72">
          <IconSearch
            size={14}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            placeholder="Buscar certificação ou provedor..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="pl-8"
            aria-label="Buscar certificações"
          />
        </div>

        <Select value={nivel} onValueChange={(v) => v && setNivel(v)}>
          <SelectTrigger className="sm:w-48" aria-label="Filtrar por nível">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {nivelOptions.map((n) => (
              <SelectItem key={n} value={n}>
                {nivelLabel[n]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={formato} onValueChange={(v) => v && setFormato(v)}>
          <SelectTrigger className="sm:w-52" aria-label="Filtrar por formato">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {formatoOptions.map((f) => (
              <SelectItem key={f} value={f}>
                {formatoLabel[f]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={etapa} onValueChange={(v) => v && setEtapa(v)}>
          <SelectTrigger className="sm:w-52" aria-label="Filtrar por etapa">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {etapaOptions.map((e) => (
              <SelectItem key={e} value={e}>
                {etapaLabel[e]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <button
          type="button"
          onClick={() => setApenasGratuitas((v) => !v)}
          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
            apenasGratuitas
              ? 'border-green-600 bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400'
              : 'hover:bg-muted'
          }`}
          aria-pressed={apenasGratuitas}
        >
          Somente gratuitas
        </button>

        {hasFilters && (
          <button
            type="button"
            onClick={limparFiltros}
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            <IconX size={12} aria-hidden="true" />
            Limpar filtros
          </button>
        )}
      </div>

      {/* Resultado */}
      <div className="flex items-center gap-2">
        <Badge variant="secondary">{filtradas.length} resultado{filtradas.length !== 1 ? 's' : ''}</Badge>
      </div>

      {filtradas.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          Nenhuma certificação encontrada com os filtros selecionados.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtradas.map((cert, i) => (
            <div key={i} className="flex flex-col gap-1">
              <CertCard cert={cert} />
              <p className="px-1 text-[11px] text-muted-foreground">
                Trilha:{' '}
                <a href={`/carreira/${cert.carreiraSlug}`} className="hover:underline">
                  {cert.carreiraNome}
                </a>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
