# components

Organização por **escopo**, para suportar múltiplas landing pages sem misturar
o que é específico de cada uma com o que é reutilizável.

```
components/
  ui/        # design system COMPARTILHADO — primitivos genéricos, sem dado de marca
  forms/     # COMPARTILHADO — embed do YayForms + repasse de UTM/SCK/SRC (fase 2)
  lp1/       # tudo da LP1 (Outlier Experience)
    sections/  # uma pasta/arquivo por seção
    ui/        # UI de marca da LP1 (lê config/lp1, ex.: CTAButton, WhatsappFloat)
    index.ts   # barrel: re-exporta sections + ui
  lp2/       # espelho pronto para a próxima LP
    sections/
    ui/
```

## Regra do boundary

- **`components/ui/`** → só entra aqui o que é reutilizável por **qualquer** LP:
  zero dado de marca, zero leitura de `config/lpN`. Ex.: `Container`, `Section`,
  `Button`, `Badge`, `Card`, `SectionLabel`, `GradientText`, `Divider`,
  `WhatsappIcon` (SVG puro).
- **`components/lpN/`** → tudo que pertence àquela LP: as seções e o UI de marca
  (componentes que leem `config/lpN` ou têm conteúdo/identidade do evento, como
  `CTAButton` e `WhatsappFloat`).

Dados estáticos ficam em `src/config/lpN/`. As páginas em `src/app/lpN/`.
