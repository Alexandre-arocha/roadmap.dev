'use client';

import { useState, useMemo } from 'react';
import Fuse from 'fuse.js';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CarreiraCard } from '@/components/carreira-card';
import { CertCard } from '@/components/cert-card';
import { IconSearch, IconX } from '@tabler/icons-react';
import type { Carreira, Certificacao, Area } from '@/content/types';

type CarreiraComMeta = Carreira & { areaSlug: string; areaNome: string };
type CertComMeta = Certificacao & { carreiraSlug: string; carreiraNome: string; areaSlug: string };

function parseTempo(total?: string): 'curto' | 'medio' | 'longo' | null {
  if (!total) return null;
  const lower = total.toLowerCase();
  // look for numbers in the string to categorise
  const nums = lower.match(/\d+/g)?.map(Number) ?? [];
  if (nums.length === 0) return null;
  const max = Math.max(...nums);
  if (max <= 6) return 'curto';
  if (max <= 12) return 'medio';
  return 'longo';
}

export function BuscaClient({
  carreiras,
  certs,
  areas,
}: {
  carreiras: CarreiraComMeta[];
  certs: CertComMeta[];
  areas: Area[];
}) {
  const [query, setQuery] = useState('');
  const [areaFiltro, setAreaFiltro] = useState('todos');
  const [demandaFiltro, setDemandaFiltro] = useState('todos');
  const [tempoFiltro, setTempoFiltro] = useState('todos');
  const [apenasComCerts, setApenasComCerts] = useState(false);

  const hasFilters =
    areaFiltro !== 'todos' ||
    demandaFiltro !== 'todos' ||
    tempoFiltro !== 'todos' ||
    apenasComCerts;

  function clearFilters() {
    setAreaFiltro('todos');
    setDemandaFiltro('todos');
    setTempoFiltro('todos');
    setApenasComCerts(false);
  }

  const carreirasFiltradas = useMemo(() => {
    return carreiras.filter((c) => {
      if (areaFiltro !== 'todos' && c.areaSlug !== areaFiltro) return false;
      if (demandaFiltro !== 'todos' && c.demanda !== demandaFiltro) return false;
      if (tempoFiltro !== 'todos') {
        const cat = parseTempo(c.tempoEstimado?.total);
        if (cat !== tempoFiltro) return false;
      }
      if (apenasComCerts && c.certificacoes.length === 0) return false;
      return true;
    });
  }, [carreiras, areaFiltro, demandaFiltro, tempoFiltro, apenasComCerts]);

  const fuseCarreiras = useMemo(
    () =>
      new Fuse(carreirasFiltradas, {
        keys: ['nome', 'resumo', 'areaNome'],
        threshold: 0.35,
        includeScore: true,
      }),
    [carreirasFiltradas]
  );

  const fuseCerts = useMemo(
    () =>
      new Fuse(certs, {
        keys: ['nome', 'provedor', 'carreiraNome'],
        threshold: 0.35,
        includeScore: true,
      }),
    [certs]
  );

  const resultadosCarreiras = useMemo(
    () =>
      query.trim()
        ? fuseCarreiras.search(query).slice(0, 9).map((r) => r.item)
        : hasFilters
          ? carreirasFiltradas.slice(0, 18)
          : [],
    [query, fuseCarreiras, hasFilters, carreirasFiltradas]
  );

  const resultadosCerts = useMemo(
    () => (query.trim() ? fuseCerts.search(query).slice(0, 9).map((r) => r.item) : []),
    [query, fuseCerts]
  );

  const total = resultadosCarreiras.length + resultadosCerts.length;

  const showEmpty =
    (query.trim() || hasFilters) && total === 0;
  const showPrompt = !query.trim() && !hasFilters;

  return (
    <div className="space-y-6">
      {/* Search input */}
      <div className="relative">
        <IconSearch
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          autoFocus
          placeholder="Ex.: segurança, DevOps, AWS, Python..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 py-5 text-base"
          aria-label="Campo de busca"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Select value={areaFiltro} onValueChange={(v) => v && setAreaFiltro(v)}>
          <SelectTrigger className="sm:w-44" aria-label="Filtrar por área">
            <SelectValue placeholder="Área" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todas as áreas</SelectItem>
            {areas.map((a) => (
              <SelectItem key={a.slug} value={a.slug}>
                {a.nome}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={demandaFiltro} onValueChange={(v) => v && setDemandaFiltro(v)}>
          <SelectTrigger className="sm:w-44" aria-label="Filtrar por demanda">
            <SelectValue placeholder="Demanda" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Toda demanda</SelectItem>
            <SelectItem value="alta">Alta demanda</SelectItem>
            <SelectItem value="media">Demanda média</SelectItem>
            <SelectItem value="nicho">Nicho</SelectItem>
          </SelectContent>
        </Select>

        <Select value={tempoFiltro} onValueChange={(v) => v && setTempoFiltro(v)}>
          <SelectTrigger className="sm:w-44" aria-label="Filtrar por tempo estimado">
            <SelectValue placeholder="Duração" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Qualquer duração</SelectItem>
            <SelectItem value="curto">Curto (até 6 meses)</SelectItem>
            <SelectItem value="medio">Médio (6–12 meses)</SelectItem>
            <SelectItem value="longo">Longo (12+ meses)</SelectItem>
          </SelectContent>
        </Select>

        <button
          onClick={() => setApenasComCerts((v) => !v)}
          className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm transition-colors ${
            apenasComCerts
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-border bg-transparent text-muted-foreground hover:text-foreground'
          }`}
          aria-pressed={apenasComCerts}
        >
          Com certificações
        </button>

        {hasFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <IconX size={14} aria-hidden="true" />
            Limpar filtros
          </button>
        )}
      </div>

      {(query.trim() || hasFilters) && (
        <p className="text-sm text-muted-foreground">
          {total} resultado{total !== 1 ? 's' : ''}
          {query.trim() && (
            <>
              {' '}para{' '}
              <span className="font-medium text-foreground">&ldquo;{query}&rdquo;</span>
            </>
          )}
        </p>
      )}

      {resultadosCarreiras.length > 0 && (
        <section aria-labelledby="res-carreiras">
          <h2 id="res-carreiras" className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Carreiras
            <Badge variant="secondary">{resultadosCarreiras.length}</Badge>
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {resultadosCarreiras.map((c) => (
              <CarreiraCard key={c.slug} carreira={c} />
            ))}
          </div>
        </section>
      )}

      {resultadosCerts.length > 0 && (
        <section aria-labelledby="res-certs">
          <h2 id="res-certs" className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Certificações
            <Badge variant="secondary">{resultadosCerts.length}</Badge>
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resultadosCerts.map((cert, i) => (
              <CertCard key={i} cert={cert} />
            ))}
          </div>
        </section>
      )}

      {showEmpty && (
        <p className="py-16 text-center text-muted-foreground">
          Nenhum resultado encontrado. Tente outros termos ou limpe os filtros.
        </p>
      )}

      {showPrompt && (
        <p className="py-8 text-center text-muted-foreground">
          Digite algo para buscar carreiras, provedores ou certificações.
        </p>
      )}
    </div>
  );
}
