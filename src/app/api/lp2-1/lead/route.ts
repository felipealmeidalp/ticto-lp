import { NextResponse, type NextRequest } from "next/server";
import { syncLp2LeadData } from "@/lib/datacrazy";
import type { Lp2Lead } from "@/lib/leadLp2/types";
import { MOCK_GEO } from "@/tracking/mock";

// Auth Firebase + push pro Datacrazy precisam do runtime Node, não Edge.
export const runtime = "nodejs";

// Cria contato + negócio e preenche ~12 campos um a um (sequencial, sem
// espaçamento) — ainda assim pode passar dos 10s default. Damos folga (60s).
export const maxDuration = 60;

/** Validação simples de e-mail (espelha a do form: local@dominio.tld). */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Normaliza string vinda do body: trim + null se vazia. */
function clean(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t === "" ? null : t;
}

/**
 * POST /api/lp2-1/lead — recebe a submissão do formulário NATIVO da LP2-1 e
 * sincroniza com o Datacrazy seguindo o MESMO fluxo da LP2 (mesma pipeline,
 * qualificação binária e campos personalizados), porém:
 *  - os dados do lead vêm direto do corpo (o que o usuário preencheu);
 *  - os UTM/SCK/SRC vêm do corpo (o client lê da URL da página);
 *  - a geolocalização vem dos headers da Vercel (`x-vercel-ip-*`), igual à
 *    rota da Meta — com fallback no MOCK_GEO fora de produção.
 *
 * Diferente do webhook (200 sempre), aqui a resposta é voltada ao usuário: o
 * client espera o resultado pra mostrar o loading e o toast de conclusão.
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  const nome = clean(body?.nome);
  const email = clean(body?.email);

  // Gate mínimo: sem e-mail válido não dá pra criar/deduplicar o contato.
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "e-mail inválido" },
      { status: 400 },
    );
  }

  // Geolocalização: headers da Vercel só existem no deploy. Em local cai no
  // MOCK_GEO (só fora de produção). A cidade vem URL-encoded no header.
  const geoFallback =
    process.env.NODE_ENV === "production" ? undefined : MOCK_GEO;
  const rawCity = req.headers.get("x-vercel-ip-city") ?? geoFallback?.city;
  const cidade = rawCity ? safeDecode(rawCity) : null;
  const estado =
    req.headers.get("x-vercel-ip-country-region") ?? geoFallback?.region ?? null;
  const pais =
    req.headers.get("x-vercel-ip-country") ?? geoFallback?.country ?? null;

  // Monta o Lp2Lead direto dos dados do form + UTMs (da URL) + geo (Vercel).
  const lead: Lp2Lead = {
    nome: nome ?? "",
    email,
    telefone: clean(body?.celular) ?? "",
    cpfCnpj: clean(body?.documento),
    jaVendeOnline: clean(body?.vendeOnline),
    utmSource: clean(body?.utm_source),
    utmMedium: clean(body?.utm_medium),
    utmCampaign: clean(body?.utm_campaign),
    utmContent: clean(body?.utm_content),
    utmTerm: clean(body?.utm_term),
    sck: clean(body?.sck),
    src: clean(body?.src),
    cidade,
    estado,
    pais,
  };

  try {
    // Sem espaçamento entre os campos: as chamadas já são sequenciais (cada
    // update só dispara após o anterior concluir) e o client reautentica +
    // repete em 401. Só não martelamos em paralelo.
    const result = await syncLp2LeadData(lead, { fieldDelayMs: 0 });
    console.info("[lp2-1] lead sincronizado no Datacrazy", result);
    return NextResponse.json({ ok: true, qualificacao: result.qualificacao });
  } catch (err) {
    console.error("[lp2-1] falha ao sincronizar lead", err);
    return NextResponse.json(
      { ok: false, error: "falha ao sincronizar" },
      { status: 502 },
    );
  }
}

/** decodeURIComponent tolerante (a cidade da Vercel pode vir mal-encodada). */
function safeDecode(v: string): string {
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}
