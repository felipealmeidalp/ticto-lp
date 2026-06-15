import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Verificação da assinatura HMAC dos webhooks do YayForms (SERVER-SIDE).
 *
 * O YayForms assina o **corpo cru** (exato) da requisição com o "Segredo"
 * configurado no painel do webhook (o MESMO valor de `YAYFORMS_WEBHOOK_SECRET`)
 * usando HMAC-SHA256, e manda o hash em **hex** no header `yayforms-signature`.
 * A gente recomputa e compara em tempo constante pra descartar webhooks forjados.
 */

/** HMAC-SHA256 do corpo cru, saída em hex (64 chars). */
export function computeYayFormsSignature(rawBody: string, secret: string): string {
  return createHmac("sha256", secret).update(rawBody, "utf8").digest("hex");
}

/**
 * `true` se a assinatura recebida bate com a recomputada do corpo. Comparação em
 * tempo constante (`timingSafeEqual`) pra não vazar timing. Tolera um eventual
 * prefixo `sha256=` no header (não observado, mas barato de cobrir).
 */
export function verifyYayFormsSignature(
  rawBody: string,
  signature: string | null | undefined,
  secret: string,
): boolean {
  if (!signature) return false;
  const received = signature.includes("=")
    ? (signature.split("=").pop() ?? "")
    : signature;
  const expected = computeYayFormsSignature(rawBody, secret);
  const a = Buffer.from(expected, "hex");
  const b = Buffer.from(received, "hex");
  // hex inválido vira buffer truncado/vazio → tamanhos diferentes → rejeita.
  if (a.length === 0 || a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
