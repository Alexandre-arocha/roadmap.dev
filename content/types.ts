export type Etapa = 'fundamentos' | 'ferramentas' | 'especializacao';

export interface SalarioBR {
  junior?: string;
  pleno?: string;
  senior?: string;
  fonte?: string;
  atualizadoEm?: string;
  observacao?: string;
}

export interface LinkVagas {
  plataforma?: string;
  titulo?: string;
  nome?: string;
  url: string;
  tipo?: 'curso' | 'doc' | 'video' | 'livro' | 'artigo' | 'pratica';
  gratuito?: boolean;
  idioma?: 'pt-BR' | 'en' | 'outro';
}

export interface PerguntaFrequente {
  pergunta: string;
  resposta: string;
}

export interface TempoEstimado {
  total?: string;
  porFase?: {
    iniciante?: string;
    intermediario?: string;
    avancado?: string;
  };
}

export interface Recurso {
  titulo: string;
  url: string;
  tipo: 'curso' | 'doc' | 'video' | 'livro' | 'artigo' | 'pratica';
  gratuito: boolean;
  idioma?: 'pt-BR' | 'en' | 'outro';
  descricao?: string;
}

export interface Certificacao {
  nome: string;
  titulo?: string;
  provedor: string;
  emissor?: string;
  nivel: 'iniciante' | 'associate' | 'profissional' | 'expert';
  formato?: 'prova' | 'curso-certificado' | 'projeto';
  tipo?: 'prova' | 'curso-certificado' | 'projeto';
  custoUSD?: number;
  preco?: number;
  url: string;
  etapa?: Etapa;
  observacao?: string;
  relevancia?: string | string[];
  quando?: string;
}

export interface NoRoadmap {
  id: string;
  titulo: string;
  descricao: string;
  etapa: Etapa;
  obrigatorio: boolean;
  recursos: Recurso[];
  topicos?: string[];
}

export interface Carreira {
  slug: string;
  nome: string;
  resumo: string;
  demanda: 'alta' | 'media' | 'nicho';
  faixaSalarialBR?: string;
  salarioBR?: SalarioBR;
  linksVagas?: LinkVagas[];
  tempoEstimado?: TempoEstimado;
  faq?: PerguntaFrequente[];
  roadmap: NoRoadmap[];
  certificacoes: Certificacao[];
}

export interface Area {
  slug: string;
  nome: string;
  descricao: string;
  icone: string;
  carreiras: Carreira[];
}
