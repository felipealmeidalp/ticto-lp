import { trackEvent, newEventId } from "./trackEvent";
import { getMetaCookies } from "./metaCookies";

/**
 * trackMetaEvent — dispara um evento pro GTM (browser) E pra Meta CAPI (server)
 * com o MESMO `event_id` (deduplicação). Roda no CLIENTE.
 *
 * Fluxo:
 *  1. Gera o `event_id` e lê os cookies `_fbp`/`_fbc` do Pixel.
 *  2. `POST /api/meta` com o nome do evento, o id, a URL e (se houver) os dados
 *     do lead. O SERVIDOR normaliza + hasheia (localização + PII), envia pra Meta
 *     e devolve o `user_data` já hasheado.
 *  3. Empurra esse `user_data` (hasheado) pro dataLayer junto com o evento custom,
 *     pro GTM acionar o Pixel do browser com Advanced Matching e o mesmo `event_id`.
 *
 * Se o `/api/meta` falhar (ex.: offline), ainda dispara o evento no GTM (sem o
 * user_data do servidor) — tracking não pode quebrar a navegação.
 */

export type MetaLeadData = {
  /** Nome completo num campo só (separado em fn/ln no servidor). */
  fullName?: string;
  email?: string;
  phone?: string;
};

export async function trackMetaEvent(
  eventName: string,
  lead: MetaLeadData = {},
): Promise<void> {
  const eventId = newEventId();
  const { fbp, fbc } = getMetaCookies();
  const eventSourceUrl =
    typeof window !== "undefined" ? window.location.href : undefined;

  let userData: Record<string, unknown> = {};
  let userDataRaw: Record<string, unknown> = {};

  try {
    const res = await fetch("/api/meta", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event_name: eventName,
        event_id: eventId,
        event_source_url: eventSourceUrl,
        fbp,
        fbc,
        full_name: lead.fullName,
        email: lead.email,
        phone: lead.phone,
      }),
      keepalive: true,
    });
    const json = await res.json().catch(() => null);
    userData = json?.user_data ?? {};
    userDataRaw = json?.user_data_raw ?? {};
  } catch {
    // servidor indisponível — segue e dispara o evento no GTM mesmo assim
  }

  // Mesmo event_id no dataLayer → dedupe com a CAPI. user_data já vem hasheado;
  // user_data_raw é a versão normalizada SEM hash (só pra debug na camada de dados).
  trackEvent(eventName, {
    event_id: eventId,
    user_data: userData,
    user_data_raw: userDataRaw,
  });
}
