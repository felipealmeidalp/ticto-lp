import "server-only";

/**
 * meta — envio de eventos pra Meta Conversions API (CAPI), SERVER-SIDE.
 *
 * Roda só no servidor (Route Handler `/api/meta`) — o `META_CAPI_TOKEN` é secreto
 * e NUNCA pode ir ao client. Monta o payload `{ data: [...] }` no formato da CAPI
 * e faz POST pro endpoint da Graph API.
 *
 * O `event_id` enviado aqui deve ser o MESMO do evento do browser (Pixel via GTM),
 * pra a Meta deduplicar (não contar o PageView duas vezes).
 *
 * Env necessárias (ver `.env.example`):
 *  - META_PIXEL_ID          → ID do pixel/dataset.
 *  - META_CAPI_TOKEN        → access token da Conversions API (secreto).
 *  - META_GRAPH_API_VERSION → opcional, default abaixo.
 *  - META_TEST_EVENT_CODE   → opcional, p/ aparecer no Test Events do Events Manager.
 */

const GRAPH_API_VERSION = process.env.META_GRAPH_API_VERSION ?? "v21.0";

export type MetaUserData = {
  // Advanced Matching — normalizados e hasheados em SHA-256/hex (array de 1 hash).
  // Montados por `buildUserData` em `advancedMatching.ts`.
  em?: string[]; // e-mail
  ph?: string[]; // telefone
  fn?: string[]; // primeiro nome
  ln?: string[]; // sobrenome
  ct?: string[]; // cidade
  st?: string[]; // estado/região
  country?: string[]; // país
  // Não-hasheados:
  client_ip_address?: string;
  client_user_agent?: string;
  fbp?: string;
  fbc?: string;
};

export type MetaServerEvent = {
  event_name: string;
  event_id: string;
  event_source_url?: string;
  /** epoch em SEGUNDOS. Default = agora. */
  event_time?: number;
  /** default = "website". */
  action_source?: string;
  user_data: MetaUserData;
};

export type SendMetaResult =
  | { ok: true; status: number; body: unknown }
  | { ok: false; skipped: true }
  | { ok: false; status: number; body: unknown };

/** Remove chaves `undefined`/`""` de um objeto raso. */
function clean<T extends Record<string, unknown>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== ""),
  ) as Partial<T>;
}

/**
 * Envia um evento pra Conversions API da Meta.
 * Se as credenciais não estiverem setadas, faz no-op (`skipped`) — não quebra
 * dev/local sem Meta configurado.
 */
export async function sendMetaEvent(
  event: MetaServerEvent,
): Promise<SendMetaResult> {
  const pixelId = process.env.META_PIXEL_ID;
  const token = process.env.META_CAPI_TOKEN;
  if (!pixelId || !token) {
    return { ok: false, skipped: true };
  }

  const payload = {
    data: [
      {
        event_name: event.event_name,
        event_time: event.event_time ?? Math.floor(Date.now() / 1000),
        action_source: event.action_source ?? "website",
        event_id: event.event_id,
        ...(event.event_source_url
          ? { event_source_url: event.event_source_url }
          : {}),
        user_data: clean(event.user_data),
      },
    ],
    access_token: token,
    ...(process.env.META_TEST_EVENT_CODE
      ? { test_event_code: process.env.META_TEST_EVENT_CODE }
      : {}),
  };

  const res = await fetch(
    `https://graph.facebook.com/${GRAPH_API_VERSION}/${pixelId}/events`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    },
  );

  const body: unknown = await res.json().catch(() => null);
  return res.ok
    ? { ok: true, status: res.status, body }
    : { ok: false, status: res.status, body };
}
