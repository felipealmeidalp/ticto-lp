"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/tracking/trackEvent";

/**
 * Dispara o evento `pageView` (via trackEvent → dataLayer → GTM) assim que a
 * página carrega. Plugado no layout global, então vale pra TODAS as páginas.
 *
 * Re-dispara a cada mudança de rota (navegação client-side entre LPs também
 * conta como uma nova visualização de página).
 */
export function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    trackEvent("pageView");
  }, [pathname]);

  return null;
}
