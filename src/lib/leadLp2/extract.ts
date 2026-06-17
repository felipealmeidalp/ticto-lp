/**
 * Extração + qualificação do lead da LP2 a partir do payload do webhook do
 * YayForms.
 *
 * A LP2 não tem scoring: a qualificação é binária e sai da pergunta "Já vende
 * online?" (Sim → qualificado; Não/vazio → desqualificado). Aqui só extraímos os
 * campos e derivamos a qualificação.
 *
 * ⚠️ Os textos das perguntas (`fieldTitle`) são casados de forma TOLERANTE
 * (sem acento, caixa baixa, por substring). Títulos reais do form da LP2:
 *   "Qual seu nome completo?" · "Qual seu CPF/CNPJ?" · "Qual seu melhor e-mail?"
 *   · "Qual seu celular?" · "Já vende online?"
 * Se a redação mudar, basta ajustar os termos passados a `findByTitle`.
 */
import type { YayFormsAnswer, YayFormsPayload } from "@/lib/leadScore/types";
import { normalizeText } from "@/lib/leadScore/text";
import type { Lp2Lead, QualificacaoLp2 } from "./types";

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
 * de título/descrição (ex.: "Crie sua conta e comece a vender hoje mesmo", content
 * null) que, casados por substring, sequestrariam o match (ex.: "vende"). Só um
 * campo com resposta de fato conta.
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

export function extractLp2Lead(payload: YayFormsPayload): Lp2Lead {
  const res = payload.response ?? {};
  const answers = res.answers ?? {};
  const hidden = res.hiddenFields ?? {};
  const tracking = res.tracking ?? {};
  const geo = res.geolocation ?? {};

  return {
    nome: findByTitle(answers, "nome") ?? "",
    email: findByTitle(answers, "mail") ?? "",
    telefone: findByTitle(answers, "celular") ?? "",
    cpfCnpj: findByTitle(answers, "cpf"),
    jaVendeOnline: findByTitle(answers, "vende"),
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

/**
 * Qualificação binária da LP2: "Já vende online?" = Sim → qualificado; qualquer
 * outra resposta → desqualificado. As opções do form são "Sim" e "Ainda Não";
 * usamos whitelist do "Sim" (conservador: vazio/ausente/"Ainda Não" → desqualificado).
 */
export function qualifyLp2Lead(lead: Lp2Lead): QualificacaoLp2 {
  return normalizeText(lead.jaVendeOnline ?? "") === "sim"
    ? "qualificado"
    : "desqualificado";
}
