import "server-only";

/**
 * Client da API de leads/negócios do Datacrazy (CRM), SERVER-SIDE.
 *
 * Roda só no servidor (o webhook do YayForms). A auth é via Firebase (ver
 * `auth.ts`): toda chamada usa um `idToken` no Bearer, e se voltar 401 o token é
 * regenerado e a chamada é repetida 1x (`datacrazyFetch`).
 *
 * Fluxo da LP1: no submit, busca o lead pelo e-mail; se não existir, cria; depois
 * cria o negócio no stage da faixa e preenche os campos (ver `syncLp1.ts`).
 *
 * Env opcional (ver `.env.example`):
 *  - DATACRAZY_API_URL → override do base URL (default abaixo).
 */
import { getDatacrazyToken } from "./auth";
import type {
  CreateBusinessInput,
  CreateLeadInput,
  DatacrazyBusiness,
  DatacrazyLead,
  LeadSearchResponse,
} from "./types";

const DEFAULT_BASE_URL = "https://crm.g1.datacrazy.io/api/crm";

function getBaseUrl(): string {
  return process.env.DATACRAZY_API_URL ?? DEFAULT_BASE_URL;
}

/** Lê o JSON; se o status não for ok, lança erro com status + corpo pra debug. */
async function parseOrThrow(res: Response, ctx: string): Promise<unknown> {
  const body: unknown = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(
      `Datacrazy ${ctx} falhou (HTTP ${res.status}): ${JSON.stringify(body)}`,
    );
  }
  return body;
}

/**
 * `fetch` autenticado no Datacrazy. Injeta o Bearer (token do `auth.ts`) e, se a
 * resposta for 401, regenera o token (forceRefresh) e repete a chamada UMA vez —
 * o `idToken` do Firebase expira em ~1h.
 */
async function datacrazyFetch(
  path: string,
  init: RequestInit,
  ctx: string,
): Promise<unknown> {
  const url = `${getBaseUrl()}${path}`;
  const send = (token: string) =>
    fetch(url, {
      ...init,
      headers: {
        ...(init.headers as Record<string, string> | undefined),
        Authorization: `Bearer ${token}`,
      },
    });

  let res = await send(await getDatacrazyToken());
  if (res.status === 401) {
    res = await send(await getDatacrazyToken(true));
  }
  return parseOrThrow(res, ctx);
}

const JSON_HEADERS = { "Content-Type": "application/json" } as const;

/**
 * Busca um lead pelo e-mail. A busca do Datacrazy é por texto (pode casar por
 * nome também), então filtramos pelo e-mail EXATO pra não retornar um homônimo.
 * Retorna o lead correspondente ou `null` se não houver.
 */
export async function findLeadByEmail(
  email: string,
): Promise<DatacrazyLead | null> {
  const body = (await datacrazyFetch(
    `/leads?search=${encodeURIComponent(email)}`,
    { method: "GET" },
    "busca de lead",
  )) as LeadSearchResponse;

  const wanted = email.trim().toLowerCase();
  const data = Array.isArray(body?.data) ? body.data : [];
  return (
    data.find((l) => (l.email ?? "").trim().toLowerCase() === wanted) ?? null
  );
}

/** Cria um lead no Datacrazy (POST /leads). */
export async function createLead(
  input: CreateLeadInput,
): Promise<DatacrazyLead> {
  return (await datacrazyFetch(
    `/leads`,
    {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify({
        name: input.name,
        email: input.email,
        phone: input.phone,
        tags: input.tags ?? [],
      }),
    },
    "criação de lead",
  )) as DatacrazyLead;
}

/**
 * Busca o lead pelo e-mail; se não existir, cria. Devolve o lead e se foi criado
 * agora (`created`) — útil pro log/decisão do fluxo do webhook.
 */
export async function findOrCreateLead(
  input: CreateLeadInput,
): Promise<{ lead: DatacrazyLead; created: boolean }> {
  const existing = await findLeadByEmail(input.email);
  if (existing) return { lead: existing, created: false };
  const lead = await createLead(input);
  return { lead, created: true };
}

/** Cria um negócio (deal) ligado a um lead, já num stage (POST /businesses). */
export async function createBusiness(
  input: CreateBusinessInput,
): Promise<DatacrazyBusiness> {
  return (await datacrazyFetch(
    `/businesses`,
    {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify({ stageId: input.stageId, leadId: input.leadId }),
    },
    "criação de negócio",
  )) as DatacrazyBusiness;
}

/**
 * Atualiza UM campo adicional de um negócio (POST /additional-fields/business/
 * :businessId/:fieldId, corpo `{ value }`). A API recebe um campo por request.
 */
export async function updateBusinessField(
  businessId: string,
  fieldId: string,
  value: string,
): Promise<void> {
  await datacrazyFetch(
    `/additional-fields/business/${businessId}/${fieldId}`,
    { method: "POST", headers: JSON_HEADERS, body: JSON.stringify({ value }) },
    `update do campo ${fieldId}`,
  );
}
