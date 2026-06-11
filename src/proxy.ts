import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Proxy (antigo middleware, renomeado no Next.js 16).
 * Redireciona a raiz "/" para a landing page padrão "/lp1".
 * Como teremos múltiplas LPs (/lp1, /lp2, ...), a home aponta para a atual.
 */
export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL("/lp1", request.url));
}

export const config = {
  // Roda apenas na raiz; as demais rotas (/lp1, /lp2, assets) passam direto.
  matcher: "/",
};
