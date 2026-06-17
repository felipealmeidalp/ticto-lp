/**
 * Tipos do lead da LP2 (cadastro Ticto / campanha Ebulição).
 *
 * Diferente da LP1, a LP2 NÃO tem lead scoring numérico: a qualificação é
 * binária e deriva de uma única pergunta ("Já vende online?"). Por isso aqui não
 * há `Faixa`/`breakdown` — só os campos extraídos + a qualificação.
 *
 * Os tipos genéricos do payload do YayForms (YayFormsPayload, etc.) são
 * reaproveitados de `@/lib/leadScore/types` (são genéricos, não específicos da LP1).
 */

/** Qualificação binária da LP2 (deriva da pergunta "Já vende online?"). */
export type QualificacaoLp2 = "qualificado" | "desqualificado";

/** Lead da LP2 normalizado a partir do payload do YayForms. */
export interface Lp2Lead {
  nome: string;
  email: string;
  telefone: string;
  /** Documento informado no form (CPF ou CNPJ) — campo próprio da LP2. */
  cpfCnpj: string | null;
  /** Resposta crua de "Já vende online?" (ex.: "Sim"/"Não") — base da qualificação. */
  jaVendeOnline: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  sck: string | null;
  src: string | null;
  // Geolocalização (vem do `response.geolocation` do YayForms) → campos de
  // Localização do negócio no Datacrazy.
  cidade: string | null;
  estado: string | null;
  pais: string | null;
}
