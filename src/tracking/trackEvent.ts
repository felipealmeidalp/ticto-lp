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

/**
 * Dispara um evento personalizado no dataLayer pro GTM acionar.
 *
 * @param eventName  Nome do evento custom (acionador no GTM).
 * @param params     Dados extras opcionais a anexar no push (ex.: UTMs).
 * @returns          O `event_id` gerado (use o MESMO no server-side p/ dedupe).
 */
export function trackEvent(
  eventName: string,
  params: Record<string, unknown> = {},
): string {
  const eventId = crypto.randomUUID();

  // SSR / pré-hidratação: sem window não há dataLayer. Retorna o id mesmo assim.
  if (typeof window === "undefined") return eventId;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: eventName,
    event_id: eventId,
    ...params,
  });

  return eventId;
}
