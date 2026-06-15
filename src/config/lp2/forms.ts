/**
 * Dados do formulário de captura da LP2 (cadastro Ticto / campanha Ebulição).
 *
 * O formulário vive no YayForms e fica embeddado inline no lugar do card de
 * cadastro (coluna direita) — ver `FormCard` + `YayFormsInline`.
 * `yayFormsWidgetId` é o id do form no YayForms.
 */
export const lp2Form = {
  yayFormsWidgetId: "RDNrm1B",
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
