/**
 * Carregador (uma única vez) do script de embed do YayForms.
 *
 * O `embed.js` expõe `window.yf` com, entre outras coisas, `load()` — que varre o
 * DOM atrás de `[data-yf-widget]` ainda não montados e injeta o iframe de cada um
 * (puxando o `widget.css` sozinho). Reaproveitamos o mesmo `<script>` entre todas
 * as chamadas e resolvemos a Promise quando `window.yf` está pronto.
 */
const SCRIPT_SRC = "https://embed.yayforms.link/next/embed.js";

type YayFormsApi = {
  /** Inicializa os `[data-yf-widget]` ainda não montados. */
  load?: () => void;
  /** Reinicializa TODOS os embeds (mesmo os já montados). */
  reload?: () => void;
};

declare global {
  interface Window {
    yf?: YayFormsApi;
  }
}

let loadPromise: Promise<void> | null = null;

export function loadYayFormsEmbed(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.yf?.load) return Promise.resolve();
  if (loadPromise) return loadPromise;

  loadPromise = new Promise<void>((resolve, reject) => {
    const fail = () => reject(new Error("Falha ao carregar o embed do YayForms"));
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${SCRIPT_SRC}"]`,
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", fail, { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", fail, { once: true });
    document.body.appendChild(script);
  });

  return loadPromise;
}
