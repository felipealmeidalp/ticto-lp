import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Proxy (antigo middleware, renomeado no Next.js 16).
 * Redireciona a raiz "/" para a landing page padrão "/lp1".
 * Como teremos múltiplas LPs (/lp1, /lp2, ...), a home aponta para a atual.
 *
 * ⚠️ PRESERVA A QUERY STRING: a URL de divulgação leva os params na raiz
 * (`/?utm_source=...&sck=...&src=...`). Clonamos a URL da request (que mantém a
 * search) e só trocamos o pathname — `new URL("/lp1", request.url)` jogaria a
 * query fora, e os UTMs/sck/src nunca chegariam ao form/YayForms.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = "/lp1";
  return NextResponse.redirect(url);
}

export const config = {
  // Roda apenas na raiz; as demais rotas (/lp1, /lp2, assets) passam direto.
  matcher: "/",
};
