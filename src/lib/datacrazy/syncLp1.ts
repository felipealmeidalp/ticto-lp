import "server-only";

/**
 * Orquestração do fluxo da LP1: do payload do webhook do YayForms ao Datacrazy.
 *
 * Passos (nesta ordem):
 *  1. Extrai o lead do payload e calcula o lead scoring (faixa de qualificação).
 *  2. Busca/cria o CONTATO no Datacrazy (dedupe por e-mail).
 *  3. Cria o NEGÓCIO já no stage correspondente à faixa.
 *  4. Preenche os campos adicionais do negócio UM A UM, com espaçamento entre os
 *     requests (a API do Datacrazy não é oficial — não convém martelar).
 *
 * Os campos adicionais vazios são pulados (não cria campo em branco no CRM).
 */
import { extractLp1Lead } from "@/lib/leadScore/extract";
import { scoreLp1Lead } from "@/lib/leadScore/score";
import type { Faixa, YayFormsPayload } from "@/lib/leadScore/types";
import { STAGE_BY_FAIXA, BUSINESS_FIELD_IDS } from "@/config/lp1/datacrazy";
import { createBusiness, findOrCreateLead, updateBusinessField } from "./client";

/** Espaçamento padrão (ms) entre os updates de campo adicional. */
const DEFAULT_FIELD_DELAY_MS = 350;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export interface SyncLp1Options {
  /** ms entre cada update de campo adicional (default 350; use 0 em testes). */
  fieldDelayMs?: number;
}

export interface SyncLp1Result {
  crmLeadId: string;
  leadCreated: boolean;
  businessId: string;
  faixa: Faixa;
  leadScore: number;
  fieldsTotal: number;
  fieldsUpdated: number;
}

export async function syncLp1Lead(
  payload: YayFormsPayload,
  opts: SyncLp1Options = {},
): Promise<SyncLp1Result> {
  const delay = opts.fieldDelayMs ?? DEFAULT_FIELD_DELAY_MS;

  // 1. Extração + scoring.
  const lead = extractLp1Lead(payload);
  const score = scoreLp1Lead(lead);

  // 2. Contato (dedupe por e-mail).
  const { lead: crmLead, created } = await findOrCreateLead({
    name: lead.nome,
    email: lead.email,
    phone: lead.telefone,
  });

  // 3. Negócio no stage da faixa.
  const business = await createBusiness({
    stageId: STAGE_BY_FAIXA[score.faixa],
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
  push(F.faturamento, lead.faturamentoMensal);
  push(F.momento, lead.momentoDigital);
  push(F.objetivo, lead.objetivo);
  push(F.ingresso, lead.ingressoClicado);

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
    faixa: score.faixa,
    leadScore: score.leadScore,
    fieldsTotal: fields.length,
    fieldsUpdated,
  };
}
