/**
 * Extração do lead a partir do payload do webhook do YayForms (LP1).
 * Identifica as perguntas pontuadas pelo `fieldTitle` e normaliza os campos
 * num `Lp1Lead`. NÃO pontua — isso é responsabilidade do score.ts.
 */
import type {
  Ingresso,
  Lp1Lead,
  YayFormsAnswer,
  YayFormsPayload,
} from "./types";
import { normalizeText } from "./text";

/** `content` pode vir como string (texto) ou array (escolha). Retorna o 1º valor. */
function firstContent(content: YayFormsAnswer["content"]): string | null {
  if (Array.isArray(content)) return content[0] ?? null;
  if (typeof content === "string") return content;
  return null;
}

/**
 * Acha a resposta cujo título normalizado contém TODOS os termos dados.
 *
 * ⚠️ Pula campos SEM resposta (`content` vazio): o form do YayForms inclui campos
 * de título/descrição (content null) que, casados por substring, sequestrariam o
 * match. Só um campo com resposta de fato conta.
 */
function findByTitle(
  answers: Record<string, YayFormsAnswer>,
  ...terms: string[]
): string | null {
  const wanted = terms.map(normalizeText);
  for (const a of Object.values(answers)) {
    const t = normalizeText(a.fieldTitle ?? "");
    if (!wanted.every((w) => t.includes(w))) continue;
    const value = firstContent(a.content);
    if (value != null && value.trim() !== "") return value;
  }
  return null;
}

function parseIngresso(value: string | undefined): Ingresso | null {
  const v = (value ?? "").toLowerCase().trim();
  return v === "backstage" || v === "vip" || v === "start" ? v : null;
}

export function extractLp1Lead(payload: YayFormsPayload): Lp1Lead {
  const res = payload.response ?? {};
  const answers = res.answers ?? {};
  const hidden = res.hiddenFields ?? {};
  const tracking = res.tracking ?? {};
  const geo = res.geolocation ?? {};

  return {
    nome: findByTitle(answers, "qual seu nome") ?? "",
    email: findByTitle(answers, "e-mail") ?? "",
    telefone: findByTitle(answers, "telefone") ?? "",
    faturamentoMensal: findByTitle(answers, "faturamento"),
    momentoDigital: findByTitle(answers, "momento", "digital"),
    objetivo: findByTitle(answers, "motiva"),
    ingressoClicado: parseIngresso(hidden.ingresso),
    utmSource: tracking.utm_source ?? null,
    utmMedium: tracking.utm_medium ?? null,
    utmCampaign: tracking.utm_campaign ?? null,
    utmContent: tracking.utm_content ?? null,
    utmTerm: tracking.utm_term ?? null,
    sck: hidden.sck ?? null,
    src: hidden.src ?? null,
    cidade: geo.city ?? null,
    estado: geo.state ?? null,
    pais: geo.country_name ?? null,
  };
}
