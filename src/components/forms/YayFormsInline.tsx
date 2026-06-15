"use client";

import { useEffect, useState } from "react";

import { loadYayFormsEmbed } from "./yayformsEmbed";

/**
 * Embed **inline** do YayForms — o widget renderiza dentro do próprio fluxo da
 * página (sem overlay), ocupando 100% do container pai. É o irmão "in-place" do
 * `YayFormsModal`: aqui o form vive no lugar de um card da LP (ex.: o card de
 * cadastro da LP2), não num overlay full-page.
 *
 * Mecânica do embed: o `<div data-yf-widget>` é declarativo — o `embed.js` expõe
 * `window.yf.load()`, que varre o DOM atrás de `[data-yf-widget]` e injeta o
 * iframe. Como em React o div monta depois que o script pode já ter rodado,
 * chamamos o `load()` nós mesmos após garantir o script (ver `yayformsEmbed.ts`).
 *
 * O container PRECISA ter altura definida: o iframe vem com `height:100%`, então
 * sem altura no pai ele colapsa. Quem usa controla o tamanho via `className`.
 *
 * ⚠️ `data-yf-inline-on-mobile="true"` força o widget a ficar inline também no
 * mobile (sem o fullscreen automático), e `data-yf-force-touch` religa o modo
 * toque que esse ramo inline pula — sem ele, o 1º toque nos botões do form não
 * responde (mesma pegadinha documentada no `YayFormsModal`).
 */
type YayFormsInlineProps = {
  /** ID do widget no YayForms (ex.: "RDNrm1B"). */
  widgetId: string;
  /**
   * Params da URL que o YayForms repassa ao form (e ao CRM) — UTMs, sck, src.
   * Vira o atributo `data-yf-transitive-search-params` (lista separada por vírgula).
   */
  transitiveSearchParams?: readonly string[];
  /** Classes do container (define o tamanho/aparência do slot do form). */
  className?: string;
};

export function YayFormsInline({
  widgetId,
  transitiveSearchParams,
  className,
}: YayFormsInlineProps) {
  // Device de toque? Só nesse caso ligamos o `force-touch` do YayForms (em
  // desktop ele renderizaria o form em modo toque, o que não queremos).
  const [isTouch, setIsTouch] = useState(false);
  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  // Carrega o script e inicializa o widget assim que o div já está no DOM.
  useEffect(() => {
    let cancelled = false;
    void loadYayFormsEmbed().then(() => {
      if (!cancelled) window.yf?.load?.();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className={className}>
      {/* Spinner de fundo enquanto o iframe carrega (o embed cobre por cima). */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="h-9 w-9 animate-spin rounded-full border-2 border-black/10 border-t-[#5BBED9]" />
      </div>

      {/* Embed inline do YayForms. */}
      <div
        data-yf-widget={widgetId}
        data-yf-inline-on-mobile="true"
        data-yf-force-touch={isTouch ? "true" : undefined}
        data-yf-transitive-search-params={
          transitiveSearchParams && transitiveSearchParams.length > 0
            ? transitiveSearchParams.join(",")
            : undefined
        }
        className="absolute inset-0"
        style={{ width: "100%", height: "100%", opacity: 100 }}
      />
    </div>
  );
}
