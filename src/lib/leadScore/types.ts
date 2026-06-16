/** Categorias de ingresso (hiddenFields.ingresso). */
export type Ingresso = "backstage" | "vip" | "start";

/** Faixa de classificação do score. */
export type Faixa = "super-quente" | "quente" | "morno" | "frio";

/** Lead normalizado extraído do payload do YayForms (entrada da pontuação). */
export interface Lp1Lead {
  nome: string;
  email: string;
  telefone: string;
  faturamentoMensal: string | null;
  momentoDigital: string | null;
  objetivo: string | null;
  ingressoClicado: Ingresso | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  sck: string | null;
  src: string | null;
  // Geolocalização (vem do `response.geolocation` do YayForms) — não pontua,
  // mas vai pros campos de Localização do negócio no Datacrazy.
  cidade: string | null;
  estado: string | null;
  pais: string | null;
}

/** Resultado da pontuação. */
export interface LeadScoreResult {
  leadScore: number;
  faixa: Faixa;
  classificacao: string;
  objetivoOutro: string | null;
  breakdown: {
    faturamento: number;
    momento: number;
    ingresso: number;
    objetivo: number;
  };
}

/** Forma (parcial) do payload do webhook do YayForms que nos interessa. */
export interface YayFormsAnswer {
  fieldTitle: string;
  content: string | string[] | null;
}

/** Geolocalização que o YayForms anexa à submissão (por IP). */
export interface YayFormsGeolocation {
  city?: string | null;
  state?: string | null;
  region?: string | null;
  country_code?: string | null;
  country_name?: string | null;
}

export interface YayFormsResponse {
  hiddenFields?: Record<string, string> | null;
  tracking?: Record<string, string> | null;
  answers?: Record<string, YayFormsAnswer> | null;
  geolocation?: YayFormsGeolocation | null;
}

export interface YayFormsPayload {
  response?: YayFormsResponse | null;
}
