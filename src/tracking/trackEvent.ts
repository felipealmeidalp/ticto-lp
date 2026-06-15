/**
 * trackEvent — ponte client-side pro GTM com deduplicação na Meta.
 *
 * Fluxo:
 *  1. Gera um `event_id` aleatório (crypto.randomUUID()).
 *  2. Empurra esse id + o nome do evento pro `dataLayer`, de onde o GTM
 *     (client-side) consegue ler via Data Layer Variable.
 *  3. O próprio push dispara um **evento personalizado** (a chave `event`)
 *     que o GTM usa como ACIONADOR ("Custom Event").
 *  4. Retorna o `event_id` pra quem chamou — o mesmo id deve ser repassado
 *     ao disparo server-side (Conversions API) pra Meta deduplicar o evento
 *     que chega pelo Pixel (browser) e pela CAPI (servidor).
 *
 * Quem chama decide o nome do evento (ex.: "lead", "complete_registration").
 */

type DataLayerEvent = {
  event: string;
  event_id: string;
  [key: string]: unknown;
};

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

/** Gera um event_id aleatório (dedupe na Meta). */
export function newEventId(): string {
  return crypto.randomUUID();
}

/**
 * Dispara um evento personalizado no dataLayer pro GTM acionar.
 *
 * @param eventName  Nome do evento custom (acionador no GTM).
 * @param params     Dados extras opcionais a anexar no push (ex.: `user_data`,
 *                   UTMs). Pode trazer um `event_id` próprio (p/ casar com um
 *                   disparo server-side já feito); senão, um novo é gerado.
 * @returns          O `event_id` usado (gere/reuse o MESMO no server-side p/ dedupe).
 */
export function trackEvent(
  eventName: string,
  params: Record<string, unknown> = {},
): string {
  const eventId =
    typeof params.event_id === "string" ? params.event_id : newEventId();

  // SSR / pré-hidratação: sem window não há dataLayer. Retorna o id mesmo assim.
  if (typeof window === "undefined") return eventId;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: eventName,
    ...params,
    event_id: eventId,
  });

  return eventId;
}
