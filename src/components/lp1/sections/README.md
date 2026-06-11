# lp1/sections

Uma pasta/arquivo por seção da LP1 (Outlier Experience). Cada seção é um componente
isolado, montado pela `src/app/lp1/page.tsx` na ordem do design (via barrel
`@/components/lp1`).

Ordem prevista (ver `docs/lp1-doc.md` + `docs/lp1-screenshots/`):

1. Navbar
2. Hero
3. WhatTroubleYou — "O que te trouxe até aqui..."
4. Speakers2025 — palestrantes 2025
5. Features — público-alvo
6. Testimonials — depoimentos
7. Countries — 12 países
8. Pricing — ingressos (Start / VIP / Backstage)
9. Location — Teatro Bradesco + hotéis
10. Sponsors — marcas / patrocinadores
11. About2024 — "Mais do que um evento..."
12. Gallery — galeria de fotos
13. OfficialContacts — contatos oficiais
14. Speakers2024 — carrossel
15. FAQ — accordion (Radix), fundo branco
16. WhatsappCTA — grupo do WhatsApp
17. Footer

> Reaproveitar os primitivos genéricos de `@/components/ui` (Button, Badge,
> SectionLabel, GradientText, Container, Section, Card, Divider, WhatsappIcon). O
> UI de marca da LP1 (CTAButton, WhatsappFloat) vem de `@/components/lp1/ui`. Dados
> estáticos ficam em `src/config/lp1`.
