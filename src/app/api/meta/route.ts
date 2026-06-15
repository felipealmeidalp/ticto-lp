import { NextResponse, type NextRequest } from "next/server";
import { sendMetaEvent } from "@/tracking/meta";
import { buildUserData } from "@/tracking/advancedMatching";
import { MOCK_GEO } from "@/tracking/mock";

// node:crypto (hashing) precisa do runtime Node, não Edge.
export const runtime = "nodejs";

/**
 * POST /api/meta — ponte client → Conversions API (server-side).
 *
 * O cliente manda: `event_name`, `event_id` (dedupe), `event_source_url`,
 * `_fbp`/`_fbc` e, em eventos de conversão, os dados do lead (`full_name`,
 * `email`, `phone`). Aqui no servidor a gente:
 *  - completa `client_ip_address` (header) e `client_user_agent` (header);
 *  - lê a GEOLOCALIZAÇÃO dos headers da Vercel (`x-vercel-ip-*`);
 *  - normaliza + hasheia tudo via `buildUserData`;
 *  - envia o evento pra Meta;
 *  - DEVOLVE o `user_data` (já hasheado) pro cliente empurrar no dataLayer.
 *
 * Sempre responde 200 (tracking não quebra a UX); o resultado vai no corpo.
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  if (!body?.event_name || !body?.event_id) {
    return NextResponse.json(
      { ok: false, error: "missing event_name/event_id" },
      { status: 400 },
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    undefined;
  const userAgent = req.headers.get("user-agent") ?? undefined;

  // Geolocalização: headers da Vercel só existem no deploy. Em local caem no
  // MOCK_GEO (só fora de produção — prod nunca usa geo falsa).
  const geoFallback =
    process.env.NODE_ENV === "production" ? undefined : MOCK_GEO;
  const country =
    req.headers.get("x-vercel-ip-country") ?? geoFallback?.country;
  const region =
    req.headers.get("x-vercel-ip-country-region") ?? geoFallback?.region;
  const city = req.headers.get("x-vercel-ip-city") ?? geoFallback?.city;

  const { userData, raw } = buildUserData({
    fullName: body.full_name ?? body.name,
    email: body.email,
    phone: body.phone,
    city,
    region,
    country,
    clientIpAddress: ip,
    clientUserAgent: userAgent,
    fbp: body.fbp,
    fbc: body.fbc,
  });

  const result = await sendMetaEvent({
    event_name: body.event_name,
    event_id: body.event_id,
    event_source_url: body.event_source_url,
    user_data: userData,
  });

  // Volta sempre (mesmo sem credenciais Meta) p/ ir ao dataLayer:
  // - user_data: hasheado (igual ao enviado à Meta)
  // - user_data_raw: normalizado SEM hash (debug; não vai pra Meta)
  return NextResponse.json({ ...result, user_data: userData, user_data_raw: raw });
}
