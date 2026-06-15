/**
 * Dados do formulário de captura da LP1 (Outlier Experience).
 *
 * O formulário vive no YayForms e abre num overlay full-page nosso, com o widget
 * embeddado inline, pelos botões de compra dos cards de ingresso — ver
 * `YayFormsModal`. `yayFormsWidgetId` é o id do form no YayForms.
 */
export const lp1Form = {
  yayFormsWidgetId: "wBMNjOb",
  /**
   * Params da URL que o YayForms repassa ao form (e, por consequência, ao
   * Datacrazy) via `data-yf-transitive-search-params`. Cobre o requisito de
   * rastreamento UTM/SCK/SRC do desafio.
   */
  transitiveSearchParams: [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "sck",
    "src",
  ],
} as const;
