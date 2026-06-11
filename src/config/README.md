# config

Dados estáticos das landing pages, fora do JSX, para manter os componentes focados
na apresentação. **Um diretório por LP**, espelhando `components/lpN/`.

```
config/
  lp1/   # dados da LP1 (Outlier Experience)
  lp2/   # dados da próxima LP
```

Conteúdo da `lp1/` (um arquivo por domínio):

- `event.ts` — metadados do evento (data, local, URLs de CTA)
- `navigation.ts` — links da navbar
- `speakers.ts` — palestrantes 2025 (nome, descrição, imagem)
- `speakers2024.ts` — palestrantes do carrossel da edição anterior
- `testimonials.ts` — depoimentos
- `features.ts` — público-alvo
- `pricing.ts` — ingressos (Start / VIP / Backstage)
- `countries.ts` — países e bandeiras
- `hotels.ts` — hotéis próximos ao local
- `brands.ts` — marcas / patrocinadores
- `experiences.ts` — fotos da seção "Mais do que um evento..."
- `gallery.ts` — galeria de fotos
- `contacts.ts` — contatos oficiais e redes
- `footer.ts` — links do rodapé
- `faq.tsx` — perguntas e respostas
