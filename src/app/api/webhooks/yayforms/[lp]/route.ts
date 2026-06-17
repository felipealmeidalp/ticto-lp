import { NextResponse, type NextRequest } from "next/server";
import {
  computeYayFormsSignature,
  verifyYayFormsSignature,
} from "@/lib/yayforms";
import { syncLp1Lead, syncLp2Lead } from "@/lib/datacrazy";
import type { YayFormsPayload } from "@/lib/leadScore/types";

// crypto (HMAC) + o push pro Datacrazy precisam do runtime Node, não Edge.
export const runtime = "nodejs";

// O sync da LP1 cria contato + negócio e preenche ~14 campos um a um (com
// espaçamento) — pode passar dos 10s default. Damos folga (Vercel: até 60s).
export const maxDuration = 60;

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
 * A assinatura HMAC-SHA256 do corpo (header `yayforms-signature` × env
 * `YAYFORMS_WEBHOOK_SECRET`) já é verificada aqui — ver `@/lib/yayforms`.
 *
 * Próximos passos (TODO):
 *  1. Mapear os campos do payload: nome, email, telefone + utm_, sck, src, ingresso.
 *  2. Criar o lead no Datacrazy via API dele, com o mapeamento correto da `lp`.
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

  // Verifica a assinatura HMAC (se o secret estiver configurado). Sem secret,
  // não dá pra verificar — em produção isso é um risco, então avisamos no log.
  const secret = process.env.YAYFORMS_WEBHOOK_SECRET;
  if (secret) {
    const signature = req.headers.get("yayforms-signature");
    if (!verifyYayFormsSignature(raw, signature, secret)) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(
          `[yayforms webhook] lp=${lp} assinatura inválida`,
          `\n  recebida:  ${signature}`,
          `\n  esperada:  ${computeYayFormsSignature(raw, secret)}`,
        );
      }
      return NextResponse.json(
        { ok: false, error: "invalid signature" },
        { status: 401 },
      );
    }
  } else if (process.env.NODE_ENV === "production") {
    console.warn(
      "[yayforms webhook] YAYFORMS_WEBHOOK_SECRET ausente — webhook NÃO verificado",
    );
  }

  let payload: unknown = null;
  try {
    payload = raw ? JSON.parse(raw) : null;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid JSON" }, { status: 400 });
  }

  console.info(`[yayforms webhook] lp=${lp} recebido`, payload);

  // Sincroniza com o Datacrazy conforme a LP de origem. Cada LP tem seu fluxo:
  //  - LP1: extrai → pontua (lead scoring) → cria contato + negócio no stage da
  //    faixa → preenche os campos adicionais.
  //  - LP2: extrai → qualifica (binária: "Já vende online?") → cria contato +
  //    negócio no stage da qualificação → preenche os campos adicionais.
  // Em erro NÃO propagamos: se respondêssemos !=200, o YayForms reenviaria e
  // criaria negócios duplicados (o contato é deduplicado, o negócio não). Logamos
  // e seguimos — o erro fica registrado pra reprocessar manualmente se preciso.
  try {
    if (lp === "lp1") {
      const result = await syncLp1Lead(payload as YayFormsPayload);
      console.info(`[yayforms webhook] lp1 sincronizado no Datacrazy`, result);
    } else if (lp === "lp2") {
      const result = await syncLp2Lead(payload as YayFormsPayload);
      console.info(`[yayforms webhook] lp2 sincronizado no Datacrazy`, result);
    }
  } catch (err) {
    console.error(`[yayforms webhook] ${lp} falhou ao sincronizar`, err);
  }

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
