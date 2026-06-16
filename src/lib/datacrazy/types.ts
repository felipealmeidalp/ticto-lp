/**
 * Tipos da API de leads do Datacrazy (CRM).
 *
 * Modelamos só os campos que a gente usa/lê; o lead do CRM tem vários outros
 * (rating, source, company, notes, metrics, etc.) que ficam acessíveis via index
 * signature sem precisar tipar tudo.
 */

export interface DatacrazyAddress {
  zip?: string;
  address?: string;
  block?: string;
  city?: string;
  state?: string;
  country?: string;
  complement?: string;
  number?: string;
}

/** Canal de contato do lead (EMAIL, WHATSAPP, ...). */
export interface DatacrazyContact {
  platform: string;
  contactId: string;
  instanceId?: string | null;
  lastContactStatus?: string | null;
}

/** Lead como o Datacrazy devolve (subset tipado + resto via index signature). */
export interface DatacrazyLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  rawPhone?: string;
  tags?: unknown[];
  lists?: unknown[];
  address?: DatacrazyAddress;
  contacts?: DatacrazyContact[];
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

/** Payload mínimo pra criar um lead (POST /leads). */
export interface CreateLeadInput {
  name: string;
  email: string;
  phone: string;
  tags?: string[];
}

/** Negócio (deal) como o Datacrazy devolve — só o que a gente usa. */
export interface DatacrazyBusiness {
  id: string;
  stageId?: string;
  leadId?: string;
  [key: string]: unknown;
}

/** Payload pra criar um negócio (POST /businesses). */
export interface CreateBusinessInput {
  stageId: string;
  leadId: string;
}

/** Envelope da busca (GET /leads?search=...). */
export interface LeadSearchResponse {
  data: DatacrazyLead[];
}
