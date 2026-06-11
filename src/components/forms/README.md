# forms

Componentes do formulário de captura.

- Embed do **YayForms** na landing page (inline / pop-up / slider).
- Wiring do repasse de parâmetros de rastreamento (UTM / SCK / SRC) para o form,
  via `data-yf-transitive-search-params` ou campos hidden equivalentes.
- A lógica de captura/persistência dos parâmetros vive em `src/lib/tracking.ts`.

> O formulário não precisa seguir o visual do Figma — pode usar o estilo padrão
> do YayForms. Foco em ser funcional e integrado ao CRM Datacrazy.
