# lp2

Espelho da estrutura da LP1, pronto para a próxima landing page.

- `sections/` — uma pasta/arquivo por seção da LP2 (componentes isolados).
- `ui/` — UI específico da marca da LP2 (componentes que carregam dados/identidade
  da LP2, ex.: CTA com o link do evento). Primitivos genéricos continuam vindo do
  design system compartilhado em `@/components/ui`.

Dados estáticos da LP2 ficam em `src/config/lp2/`. A página vive em `src/app/lp2/`
e a raiz `/` é redirecionada pelo `src/proxy.ts`.
