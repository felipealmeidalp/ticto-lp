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
   *
   * `ingresso` é específico da LP1: não vem da URL de origem, é injetado por nós
   * na URL no momento em que o card de ingresso é clicado (ver `Pricing` →
   * `YayFormsModal` com `extraParams`), carregando a categoria escolhida
   * (`backstage` | `vip` | `start`). Pra chegar ao lead, o form no YayForms
   * precisa ter um campo oculto chamado `ingresso` mapeado no Datacrazy.
   */
  transitiveSearchParams: [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "sck",
    "src",
    "ingresso",
  ],
} as const;
