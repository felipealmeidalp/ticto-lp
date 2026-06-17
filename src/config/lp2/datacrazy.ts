/**
 * Mapeamentos do Datacrazy específicos da LP2 (cadastro Ticto / campanha Ebulição).
 *
 * A LP2 cai num PIPELINE diferente da LP1 e sua qualificação é binária (não tem
 * scoring): a pergunta "Já vende online?" define o stage.
 *
 * ⚠️ A API do Datacrazy não é pública (IDs capturados via DevTools). Se o pipeline
 * for recriado, estes IDs mudam — reextrair e atualizar aqui.
 */
import type { QualificacaoLp2 } from "@/lib/leadLp2/types";

/** Pipeline da LP2 no Datacrazy (referência; o negócio é criado pelo stageId). */
export const PIPELINE_ID = "94a4a373-8b87-4cef-8806-2e40528bd1a2";

/**
 * Stage do pipeline da LP2 por qualificação. O negócio nasce no stage certo
 * conforme a resposta de "Já vende online?".
 */
export const STAGE_BY_QUALIFICACAO: Record<QualificacaoLp2, string> = {
  qualificado: "88c8779f-1cd7-4a63-ade9-ebc01a504380", // "Sim, já vende online"
  desqualificado: "a7f4b4dc-6cca-439c-a37e-6ffb8c2b7d87", // "Não vende online"
};

/**
 * IDs dos campos adicionais (additional-fields) do NEGÓCIO na LP2.
 *
 * UTM/sck/src + cidade/estado/país são os MESMOS campos globais do CRM usados na
 * LP1 (mesmos IDs — replicados aqui pra manter a config da LP2 self-contained).
 * A LP2 NÃO tem faturamento/momento/objetivo/ingresso; em compensação tem dois
 * campos PRÓPRIOS: "Já vende online?" e "CPF/CNPJ".
 */
export const BUSINESS_FIELD_IDS = {
  utmSource: "81568bff-093d-4e59-8b95-3aa94525871e",
  utmMedium: "f5d5918b-b056-4b3f-b5f8-574cd521da0b",
  utmCampaign: "887d9f8d-f90b-45ef-979c-74c224d6d6cd",
  utmContent: "f7338e0b-4361-44c3-8c6a-7eb0ca622806",
  utmTerm: "ed6cd473-9564-465d-9ee4-784306d89c68",
  sck: "62939a6a-c611-4d60-87be-15f35407cae7",
  src: "02fcc3b0-ae84-4604-81ba-196b01c5eb98",
  cidade: "ed5fb2c2-9067-4e72-9101-68a0e3cda845",
  estado: "293e24ae-c054-41dc-b7ee-179dad07ca39",
  pais: "cd6ed3bb-f16f-4a88-acb0-933b575a0a08",
  // Campos exclusivos da LP2:
  jaVendeOnline: "814da616-7d41-4080-84cb-84108c846a3a",
  cpfCnpj: "f526f84d-b131-4022-9800-2724436a52d3",
} as const;
