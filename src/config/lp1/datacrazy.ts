/**
 * Mapeamentos do Datacrazy específicos da LP1 (Outlier Experience).
 *
 * Estes IDs são do tenant/pipeline do Datacrazy da campanha — não são segredo
 * (vão no client server-side, mas poderiam ser públicos). Ficam em config porque
 * são dados estáticos da LP1; a LP2 terá os seus próprios.
 *
 * ⚠️ A API do Datacrazy não é pública (IDs capturados via DevTools). Se o pipeline
 * for recriado, estes IDs mudam — reextrair e atualizar aqui.
 */
import type { Faixa } from "@/lib/leadScore/types";

/**
 * Stage do pipeline "Outlier" por faixa de qualificação. O negócio nasce já no
 * stage certo conforme o `faixa` do lead scoring.
 */
export const STAGE_BY_FAIXA: Record<Faixa, string> = {
  frio: "35748e76-82cc-40e0-9019-0c41e5eaf7cb", // "Frio"
  morno: "bf10a6b8-9b94-486d-9ecf-1e7d90df0e47", // "Morno"
  quente: "f7f24dff-52c5-44b7-ac0e-3fbb7b22ae3c", // "Quente"
  "super-quente": "c1c96acf-ae23-410e-b8f6-a66ab3d96e16", // "Super Quente"
};

/**
 * IDs dos campos adicionais (additional-fields) do NEGÓCIO na LP1. O campo
 * "Já vende online?" existe no CRM mas é exclusivo da LP2 — por isso não está aqui.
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
  faturamento: "c29e4d49-86b8-47a5-a281-236a83ac7259",
  momento: "1c278d78-8c70-439e-9386-1c4fcd22da4d",
  objetivo: "02814fe3-fd20-44ce-b34b-118bb957defb",
  ingresso: "bac77b2f-181d-4bc4-9221-764d5c23ddbb",
} as const;
