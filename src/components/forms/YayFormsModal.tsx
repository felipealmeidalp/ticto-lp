"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useIsClient, useIsTouch } from "@/lib/hooks";

import { loadYayFormsEmbed } from "./yayformsEmbed";

/** Duração do slide de entrada/saída — deve casar com a classe `duration-300`. */
const SLIDE_MS = 300;

/**
 * Overlay **full-page** com o formulário do YayForms embeddado inline.
 *
 * Por que NÃO o popup nativo (`createPopup`) nem o fullscreen automático do
 * widget: o YayForms só entra em fullscreen no mobile (`enableFullscreen` quando
 * `isMobile && !isBigScreen`), com X e z-index próprios — no desktop fica inline.
 * Esse comportamento "meio inline, meio fullscreen" é inconsistente e feio. Aqui
 * forçamos o widget a ficar SEMPRE inline (`data-yf-inline-on-mobile`) dentro de
 * um overlay nosso `fixed inset-0`, então a experiência é a mesma no desktop e no
 * mobile: tela cheia, scroll travado, Esc/X pra fechar, sob nosso controle.
 *
 * Mecânica do embed: o `<div data-yf-widget>` é declarativo — ao abrir, chamamos
 * `window.yf.load()`, que acha o div e injeta o iframe (ver `yayformsEmbed.ts`).
 * Ao fechar, o overlay desmonta e o div some; na próxima abertura ele é recriado
 * do zero, então `load()` o inicializa novamente.
 *
 * ⚠️ `data-yf-force-touch="true"` é essencial: ao forçar o widget a ficar inline
 * no mobile, o `createWidget` pula o ramo que normalmente liga `forceTouch` junto
 * com o fullscreen. Sem o `force-touch=true` na URL, o form dentro do iframe acha
 * que está num desktop e seus botões (ex.: "Começar") não respondem ao 1º toque.
 * Religamos o `forceTouch` explicitamente, mantendo o inline.
 */
type YayFormsModalProps = {
  /** ID do widget no YayForms (ex.: "wBMNjOb"). */
  widgetId: string;
  /** Controla a visibilidade do overlay. */
  open: boolean;
  /** Chamado ao fechar (X ou Esc). */
  onClose: () => void;
  /**
   * Params da URL que o YayForms repassa ao form (e ao CRM) — UTMs, sck, src.
   * Vira o atributo `data-yf-transitive-search-params` (lista separada por vírgula).
   */
  transitiveSearchParams?: readonly string[];
  /**
   * Params dinâmicos (não vindos da URL de origem) que devem ser repassados ao
   * form **só nesta abertura** — ex.: `{ ingresso: "backstage" }` conforme o card
   * clicado na LP1. O YayForms só lê params da URL da página, então enquanto o
   * modal está aberto escrevemos cada par aqui em `window.location` (preservando
   * os params já existentes) e os removemos ao fechar. As chaves precisam estar
   * em `transitiveSearchParams` pra o YayForms repassá-las.
   */
  extraParams?: Record<string, string>;
  /**
   * Chamado quando o usuário ENVIA o form. Detectado pela mensagem `form-submit`
   * que o iframe do YayForms posta pra cá via `postMessage`. Recebe o `data` cru
   * da mensagem (normalmente só identificadores — `responseId`/`formId` —, não os
   * valores preenchidos; o PII completo chega pelo webhook server-side). Use, por
   * ex., pra redirecionar ao checkout.
   */
  onSubmit?: (data?: unknown) => void;
};

export function YayFormsModal({
  widgetId,
  open,
  onClose,
  transitiveSearchParams,
  extraParams,
  onSubmit,
}: YayFormsModalProps) {
  // Portal só depois de montar no client (evita mismatch de SSR).
  const mounted = useIsClient();

  // Device de toque? Só nesse caso ligamos o `force-touch` do YayForms (em
  // desktop ele renderizaria o form em modo toque, o que não queremos).
  const isTouch = useIsTouch();

  // Animação de slide: `rendered` mantém o overlay no DOM durante a SAÍDA pra a
  // animação rodar. A entrada (slide de baixo→cima) e a saída (cima→baixo) são
  // `@keyframes` CSS (`yf-enter`/`yf-exit`) — keyframe sempre começa do 0% no
  // (re)mount, então não precisa "primar" frame com rAF.
  const [rendered, setRendered] = useState(false);
  // Ao ABRIR, monta imediatamente: `setState` durante o render é o padrão
  // suportado pelo React p/ derivar estado de uma prop (sem o efeito que dispara
  // re-render em cascata). Ao FECHAR, o efeito abaixo desmonta após a animação.
  if (open && !rendered) setRendered(true);
  useEffect(() => {
    if (open || !rendered) return;
    const timeout = setTimeout(() => setRendered(false), SLIDE_MS);
    return () => clearTimeout(timeout);
  }, [open, rendered]);

  // Pré-carrega o script no 1º render → o 1º clique abre praticamente instantâneo.
  useEffect(() => {
    void loadYayFormsEmbed();
  }, []);

  // Trava o scroll do body enquanto o overlay está aberto.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Esc fecha.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  // Detecta o ENVIO do form. O iframe do YayForms (origin yayforms.link) posta
  // `{ type: "YFSubmit", ... }` pra cá via postMessage; ao receber, chamamos
  // `onSubmit`. A ref mantém o callback mais recente sem re-assinar o listener.
  const onSubmitRef = useRef(onSubmit);
  useEffect(() => {
    onSubmitRef.current = onSubmit;
  }, [onSubmit]);
  useEffect(() => {
    if (!open) return;
    const onMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string } | null;
      // O iframe do YayForms posta `YFSubmit` no envio (origin yayforms.link). O
      // `form-submit` fica como fallback (nome interno da lib, por garantia).
      if (
        data &&
        typeof data === "object" &&
        (data.type === "YFSubmit" || data.type === "form-submit")
      ) {
        onSubmitRef.current?.(data);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [open]);

  // Enquanto o modal está aberto, injeta os `extraParams` (ex.: ingresso=backstage)
  // na URL da página — preservando os params já existentes (UTMs etc.) — pra o
  // YayForms capturá-los junto via `transitiveSearchParams`, e os remove ao fechar.
  // Roda em `open` (um render ANTES do `load()` do widget logo abaixo), garantindo
  // que a URL já esteja pronta quando o iframe é construído.
  const extraParamsKey = extraParams ? JSON.stringify(extraParams) : "";
  useEffect(() => {
    if (!open || !extraParamsKey) return;
    const params = JSON.parse(extraParamsKey) as Record<string, string>;
    const keys = Object.keys(params);
    if (keys.length === 0) return;
    const url = new URL(window.location.href);
    for (const [key, value] of Object.entries(params)) {
      if (value) url.searchParams.set(key, value);
    }
    window.history.replaceState(null, "", url);
    return () => {
      const cleanup = new URL(window.location.href);
      for (const key of keys) cleanup.searchParams.delete(key);
      window.history.replaceState(null, "", cleanup);
    };
  }, [open, extraParamsKey]);

  // Monta o widget quando o overlay JÁ ESTÁ no DOM (`rendered`), não no `open`:
  // o `window.yf.load()` varre o DOM atrás do `[data-yf-widget]`, então o div
  // precisa já existir. Como `rendered` vira `true` um render depois de `open`,
  // disparar em `open` rodaria o `load()` antes do div existir (loading eterno).
  useEffect(() => {
    if (!rendered || !open) return;
    let cancelled = false;
    void loadYayFormsEmbed().then(() => {
      if (!cancelled) window.yf?.load?.();
    });
    return () => {
      cancelled = true;
    };
  }, [rendered, open]);

  if (!mounted || !rendered) return null;

  return createPortal(
    // Altura controlada por `.yf-fullpage` (100dvh) no globals.css — por isso
    // `top-0` em vez de `inset-0` (não fixamos `bottom`, senão voltaria a 100vh).
    // `yf-enter`/`yf-exit` (globals.css) fazem o slide (duração = SLIDE_MS).
    <div
      className={`yf-fullpage fixed inset-x-0 top-0 z-[120] flex flex-col bg-black ${
        open ? "yf-enter" : "yf-exit"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Formulário de inscrição"
    >
      {/* Barra superior com o botão de fechar. Fica FORA da área do iframe de
          propósito: no mobile o iframe é uma camada de composição própria e pode
          "vencer" o toque de um botão sobreposto (mesmo com z-index menor) — daí o
          fechar não responder. Tirando a sobreposição, o toque nunca disputa com o
          iframe. O `padding-top` respeita o safe-area (notch / barra do browser). */}
      <div
        className="flex shrink-0 justify-end px-4 pb-2"
        style={{ paddingTop: "max(env(safe-area-inset-top), 0.75rem)" }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar formulário"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 active:bg-white/30"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
            <path
              d="M5 5l10 10M15 5L5 15"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Área do form: o iframe ocupa todo o espaço abaixo da barra. O
          padding-bottom respeita o safe-area (home indicator) pra o rodapé do
          form não encostar na borda inferior. */}
      <div
        className="relative min-h-0 flex-1"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {/* Spinner de fundo enquanto o iframe carrega. */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-white" />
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
    </div>,
    document.body,
  );
}
