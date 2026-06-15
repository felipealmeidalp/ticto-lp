"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackMetaEvent } from "@/tracking/trackMetaEvent";

/**
 * Dispara o `PageView` assim que a página carrega. Plugado no layout global,
 * então vale pra TODAS as páginas.
 *
 * Usa `trackMetaEvent`, que dispara o evento no GTM (browser) E na Meta CAPI
 * (server) com o mesmo `event_id` (dedupe). No PageView só vão os dados de
 * LOCALIZAÇÃO (país/estado/cidade via headers da Vercel) — sem nome/e-mail ainda.
 *
 * Re-dispara a cada mudança de rota (navegação client-side também é page view).
 */
export function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    void trackMetaEvent("PageView");
  }, [pathname]);

  return null;
}
