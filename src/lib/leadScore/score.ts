/**
 * Pontuação do lead da LP1 (modelo puramente aditivo).
 * lead_score = faturamento + momento + ingresso + objetivo  (0–100).
 * Fonte das regras: docs/gameficacao-lp1.md.
 */
import {
  FATURAMENTO_PONTOS,
  MOMENTO_PONTOS,
  INGRESSO_PONTOS,
  OBJETIVO_PONTOS,
  FAIXAS,
} from "@/config/lp1/leadScore";
import type { Faixa, Lp1Lead, LeadScoreResult } from "./types";
import { normalizeText } from "./text";

/**
 * Casa a resposta crua contra a tabela (chaves normalizadas).
 *
 * `label` é opcional: quando informado, uma resposta não-vazia que não casa
 * nenhum bucket gera um `console.warn` (fora de produção) — útil pra flagrar
 * drift do formulário em P1/P2. Para o P4 (objetivo) NÃO passamos `label`,
 * porque "Outra" (texto livre) é um cenário esperado, não drift.
 */
function pointsFor(
  raw: string | null,
  table: Record<string, number>,
  label?: string,
): { points: number; matched: boolean } {
  if (!raw) return { points: 0, matched: false };
  const target = normalizeText(raw);
  for (const [key, value] of Object.entries(table)) {
    if (normalizeText(key) === target) return { points: value, matched: true };
  }
  if (label && process.env.NODE_ENV !== "production") {
    console.warn(`[leadScore] opção desconhecida em ${label}: ${JSON.stringify(raw)}`);
  }
  return { points: 0, matched: false };
}

function classify(score: number): { faixa: Faixa; tag: string } {
  const f = FAIXAS.find((x) => score >= x.min && score <= x.max) ?? FAIXAS[FAIXAS.length - 1];
  return { faixa: f.faixa, tag: f.tag };
}

export function scoreLp1Lead(lead: Lp1Lead): LeadScoreResult {
  const faturamento = pointsFor(lead.faturamentoMensal, FATURAMENTO_PONTOS, "faturamento").points;
  const momento = pointsFor(lead.momentoDigital, MOMENTO_PONTOS, "momento").points;
  const ingresso = lead.ingressoClicado ? INGRESSO_PONTOS[lead.ingressoClicado] : 0;

  // P4: sem `label` de propósito — não casar é "Outra" (esperado), não drift.
  // Se não casa nenhum bucket E veio texto, guarda o texto cru em objetivoOutro.
  const objMatch = pointsFor(lead.objetivo, OBJETIVO_PONTOS);
  const objetivo = objMatch.points;
  const objetivoOutro = lead.objetivo && !objMatch.matched ? lead.objetivo : null;

  const leadScore = faturamento + momento + ingresso + objetivo;
  const { faixa, tag } = classify(leadScore);

  return {
    leadScore,
    faixa,
    classificacao: tag,
    objetivoOutro,
    breakdown: { faturamento, momento, ingresso, objetivo },
  };
}
