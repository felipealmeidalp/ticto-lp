import { NextResponse, type NextRequest } from "next/server";

// Parsing (Node) e o futuro push pro Datacrazy precisam do runtime Node, não Edge.
export const runtime = "nodejs";

/**
 * Webhook do YayForms POR LANDING PAGE.
 *
 * O segmento dinâmico `[lp]` identifica de qual LP veio a submissão — cada LP cola
 * a URL com o seu sufixo no painel do YayForms:
 *   POST /api/webhooks/yayforms/lp1
 *   POST /api/webhooks/yayforms/lp2
 *
 * Isso importa no passo do Datacrazy: cada LP pode mapear campos / cair em
 * pipelines diferentes, então a rota precisa saber a origem.
 *
 * Responsabilidade (decisão de arquitetura): a rota só RECEBE o lead e, no próximo
 * passo, sobe os dados pro Datacrazy. O tracking da Meta foi delegado ao Pixel
 * nativo do YayForms — aqui NÃO disparamos evento da CAPI (misturar Pixel nativo +
 * CAPI própria duplicaria o evento, já que não dá pra compartilhar o `event_id`
 * que vive dentro do iframe do YayForms).
 *
 * Formato do payload (já mapeado de submissões reais): os campos vêm em
 * `payload.response` — `answers` (indexado por id do campo, com `content`),
 * `tracking` (os `utm_*`), `hiddenFields` (`sck`/`src`/`ingresso`), além de `id`,
 * `ipAddress`, `geolocation`, etc. A assinatura HMAC vem no header `yayforms-signature`.
 *
 * Próximos passos (TODO):
 *  1. Verificar a assinatura HMAC-SHA256 do corpo (Secret do YayForms → env
 *     `YAYFORMS_WEBHOOK_SECRET`, header `yayforms-signature`) pra descartar forjados.
 *  2. Mapear os campos do payload: nome, email, telefone + utm_, sck, src, ingresso.
 *  3. Criar o lead no Datacrazy via API dele, com o mapeamento correto da `lp`.
 */

/** LPs que têm formulário/webhook ativo. */
const ALLOWED_LPS = new Set(["lp1", "lp2"]);

type RouteContext = { params: Promise<{ lp: string }> };

export async function POST(req: NextRequest, ctx: RouteContext) {
  const { lp } = await ctx.params;
  if (!ALLOWED_LPS.has(lp)) {
    return NextResponse.json({ ok: false, error: "unknown lp" }, { status: 404 });
  }

  const raw = await req.text();

  let payload: unknown = null;
  try {
    payload = raw ? JSON.parse(raw) : null;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid JSON" }, { status: 400 });
  }

  console.info(`[yayforms webhook] lp=${lp} recebido`, payload);

  // TODO: 1) verificar HMAC · 2) mapear campos · 3) subir o lead pro Datacrazy (por `lp`).

  // Responde 200 rápido: webhooks reenviam em caso de erro/timeout.
  return NextResponse.json({ ok: true, lp });
}

/**
 * GET /api/webhooks/yayforms/:lp — health check simples pra confirmar que a rota
 * está publicada/acessível (o YayForms só usa POST).
 */
export async function GET(_req: NextRequest, ctx: RouteContext) {
  const { lp } = await ctx.params;
  if (!ALLOWED_LPS.has(lp)) {
    return NextResponse.json({ ok: false, error: "unknown lp" }, { status: 404 });
  }
  return NextResponse.json({ ok: true, endpoint: "yayforms-webhook", lp });
}
