import "server-only";

/**
 * Orquestração do fluxo da LP2: do payload do webhook do YayForms ao Datacrazy.
 *
 * Espelha o `syncLp1`, com duas diferenças:
 *  - NÃO há scoring: a qualificação é binária ("Já vende online?" → Sim/Não) e
 *    define o stage (pipeline da LP2).
 *  - Campos adicionais diferentes: sem faturamento/momento/objetivo/ingresso;
 *    com "Já vende online?" e "CPF/CNPJ".
 *
 * Passos (nesta ordem):
 *  1. Extrai o lead do payload e deriva a qualificação.
 *  2. Busca/cria o CONTATO no Datacrazy (dedupe por e-mail).
 *  3. Cria o NEGÓCIO já no stage da qualificação.
 *  4. Preenche os campos adicionais do negócio UM A UM, com espaçamento entre os
 *     requests (a API do Datacrazy não é oficial — não convém martelar).
 *
 * Os campos adicionais vazios são pulados (não cria campo em branco no CRM).
 */
import { extractLp2Lead, qualifyLp2Lead } from "@/lib/leadLp2/extract";
import type { Lp2Lead, QualificacaoLp2 } from "@/lib/leadLp2/types";
import type { YayFormsPayload } from "@/lib/leadScore/types";
import { STAGE_BY_QUALIFICACAO, BUSINESS_FIELD_IDS } from "@/config/lp2/datacrazy";
import { createBusiness, findOrCreateLead, updateBusinessField } from "./client";

/** Espaçamento padrão (ms) entre os updates de campo adicional. */
const DEFAULT_FIELD_DELAY_MS = 350;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export interface SyncLp2Options {
  /** ms entre cada update de campo adicional (default 350; use 0 em testes). */
  fieldDelayMs?: number;
}

export interface SyncLp2Result {
  crmLeadId: string;
  leadCreated: boolean;
  businessId: string;
  qualificacao: QualificacaoLp2;
  fieldsTotal: number;
  fieldsUpdated: number;
}

/**
 * Fluxo a partir do payload do webhook do YayForms (LP2): extrai o lead do
 * payload e delega ao núcleo `syncLp2LeadData`.
 */
export async function syncLp2Lead(
  payload: YayFormsPayload,
  opts: SyncLp2Options = {},
): Promise<SyncLp2Result> {
  return syncLp2LeadData(extractLp2Lead(payload), opts);
}

/**
 * Núcleo do fluxo da LP2: recebe um `Lp2Lead` JÁ montado (não importa a origem —
 * webhook do YayForms ou formulário nativo da LP2-1) e faz qualificação binária →
 * contato → negócio → campos adicionais. Mesma pipeline, mesma qualificação e
 * mesmos campos personalizados para as duas variantes.
 */
export async function syncLp2LeadData(
  lead: Lp2Lead,
  opts: SyncLp2Options = {},
): Promise<SyncLp2Result> {
  const delay = opts.fieldDelayMs ?? DEFAULT_FIELD_DELAY_MS;

  // 1. Qualificação binária ("Já vende online?").
  const qualificacao = qualifyLp2Lead(lead);

  // 2. Contato (dedupe por e-mail).
  const { lead: crmLead, created } = await findOrCreateLead({
    name: lead.nome,
    email: lead.email,
    phone: lead.telefone,
  });

  // 3. Negócio no stage da qualificação.
  const business = await createBusiness({
    stageId: STAGE_BY_QUALIFICACAO[qualificacao],
    leadId: crmLead.id,
  });

  // 4. Campos adicionais (só os preenchidos), um por request, com espaçamento.
  const F = BUSINESS_FIELD_IDS;
  const fields: Array<{ id: string; value: string }> = [];
  const push = (id: string, value: string | null | undefined) => {
    if (value != null && String(value).trim() !== "") {
      fields.push({ id, value: String(value) });
    }
  };
  push(F.utmSource, lead.utmSource);
  push(F.utmMedium, lead.utmMedium);
  push(F.utmCampaign, lead.utmCampaign);
  push(F.utmContent, lead.utmContent);
  push(F.utmTerm, lead.utmTerm);
  push(F.sck, lead.sck);
  push(F.src, lead.src);
  push(F.cidade, lead.cidade);
  push(F.estado, lead.estado);
  push(F.pais, lead.pais);
  push(F.jaVendeOnline, lead.jaVendeOnline);
  push(F.cpfCnpj, lead.cpfCnpj);

  let fieldsUpdated = 0;
  for (const field of fields) {
    if (delay > 0) await sleep(delay);
    try {
      await updateBusinessField(business.id, field.id, field.value);
      fieldsUpdated++;
    } catch (err) {
      // Best-effort: um campo que falha não derruba o negócio já criado.
      console.error(
        `[datacrazy] falha ao atualizar campo ${field.id} do negócio ${business.id}`,
        err,
      );
    }
  }

  return {
    crmLeadId: crmLead.id,
    leadCreated: created,
    businessId: business.id,
    qualificacao,
    fieldsTotal: fields.length,
    fieldsUpdated,
  };
}
