Aqui está a documentação MDX completa da landing page **Outlier Experience 2025** (`lp3.outlierxp.com.br`), com tudo que você precisa para recriar o design com fidelidade:

---

```mdx
---
title: "Outlier Experience 2025 — Design System & Documentação de Recriação"
description: "Documentação completa de engenharia reversa da landing page lp3.outlierxp.com.br"
baseUrl: "https://lp3.outlierxp.com.br"
---

# Outlier Experience 2025 — Documentação de Design

> Stack detectada: **Next.js** (App Router) + **Tailwind CSS** + **Radix UI** (Accordion)

---

# 1. Design System

## Paleta de Cores

### Cores Primárias

| Token               | Hex        | RGB                   | Uso                                           |
|---------------------|------------|-----------------------|-----------------------------------------------|
| `--primary-orange`  | `#FF7C12`  | `rgb(255, 124, 18)`   | Cor do gradiente (início), ícones de destaque |
| `--primary-red`     | `#FF052B`  | `rgb(255, 5, 43)`     | Cor do gradiente (fim), CTAs                  |
| `--accent-orange`   | `#FF7D12`  | `rgb(255, 125, 18)`   | Bordas dos botões nav                         |
| `--accent-red`      | `#FF082A`  | `rgb(255, 8, 42)`     | Variação em textos de destaque                |

### Fundos (Backgrounds)

| Token                  | Hex / Valor              | RGB                            | Uso                                       |
|------------------------|--------------------------|--------------------------------|-------------------------------------------|
| `--bg-base`            | `#000000`                | `rgb(0, 0, 0)`                 | Background global do body e maioria das seções |
| `--bg-card`            | `#0D0D0D`                | `rgb(13, 13, 13)`              | Cards de depoimentos                      |
| `--bg-card-subtle`     | `rgba(250,250,250,0.05)` | —                              | Cards de features e pricing               |
| `--bg-dark-1`          | `#070707`                | `rgb(7, 7, 7)`                 | Elementos sobrepostos escuros             |
| `--bg-dark-2`          | `#111111`                | `rgb(17, 17, 17)`              | Variação de cards                         |
| `--bg-dark-3`          | `#1A1A1A`                | `rgb(26, 26, 26)`              | Variação sutil                            |
| `--bg-surface`         | `#131212`                | `rgb(19, 18, 18)`              | Superfícies de formulário / inputs        |
| `--bg-faq`             | `#FFFFFF`                | `rgb(255, 255, 255)`           | Única seção de fundo branco (FAQ)         |
| `--bg-footer-gradient` | `#000 → #201206`         | `rgb(0,0,0) → rgb(32,18,6)`   | Seção WhatsApp/footer                     |

### Cores de Texto

| Token             | Hex       | RGB                   | Uso                               |
|-------------------|-----------|-----------------------|-----------------------------------|
| `--text-primary`  | `#FFFFFF` | `rgb(255, 255, 255)`  | Títulos e textos principais       |
| `--text-secondary`| `#F7F7F7` | `rgb(247, 247, 247)`  | Subtítulos, labels de seção       |
| `--text-muted`    | `#B5B5B5` | `rgb(181, 181, 181)`  | Textos de suporte / meta info     |
| `--text-dark`     | `#131212` | `rgb(19, 18, 18)`     | Textos sobre fundo branco (FAQ)   |
| `--text-orange`   | `#FF7C12` | `rgb(255, 124, 18)`   | Badges de label de seção         |

### Cores de Suporte

| Token              | Hex       | RGB                  | Uso                             |
|--------------------|-----------|----------------------|---------------------------------|
| `--border-dark`    | `#424242` | `rgb(66, 66, 66)`    | Bordas de cards no dark mode    |
| `--border-subtle`  | `rgba(255,255,255,0.1)` | —       | Bordas sutis em glassmorphism   |
| `--whatsapp-green` | `#00BB2D` | `rgb(0, 187, 45)`    | Botão flutuante WhatsApp        |
| `--blue-start`     | `#05B2FF` | `rgb(5, 178, 255)`   | Gradiente card Start (início)   |
| `--blue-deep`      | `#1F1BFA` | `rgb(31, 27, 250)`   | Gradiente card Start (fim)      |

---

## Gradientes Utilizados

```css
/* CTA Buttons e textos de destaque (hero, títulos de seção) */
--gradient-orange-red: linear-gradient(90deg, #FF7C12, #FF052B);

/* Card START (ingressos) */
--gradient-blue: linear-gradient(90deg, #05B2FF, #1F1BFA);

/* Card BACKSTAGE (ingressos) */
--gradient-backstage: linear-gradient(to bottom right, #161616, #373737);

/* Seção WhatsApp/CTA final */
--gradient-footer: linear-gradient(to bottom, #000000, #201206);

/* Orbe/glow dourado nos ícones de features */
--gradient-gold-orb: linear-gradient(to right, rgb(243, 222, 169) 0%, #fff 49%, rgb(185, 168, 106) 100%);

/* Divisores */
--gradient-divider: linear-gradient(#000000 0%, #424242 49%, #000000 100%);
```

---

# 2. Tipografia

## Fontes Utilizadas

| Família          | Uso                                           | Importação                   |
|------------------|-----------------------------------------------|------------------------------|
| **Tomato Grotesk** | Títulos H1–H4, botões CTA principais        | Fonte customizada local       |
| **Space Grotesk**  | Corpo de texto, parágrafos, navegação, labels | Google Fonts / local         |

```css
/* Tailwind config (tailwind.config.js) */
fontFamily: {
  tomato: ['"Tomato Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
  sans: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
}
```

---

## Escala Tipográfica

| Elemento             | Font Family    | Size    | Weight | Line Height | Letter Spacing | Cor           |
|----------------------|----------------|---------|--------|-------------|----------------|---------------|
| H2 (seção hero)      | Tomato Grotesk | `30px`  | `700`  | `34.5px`    | normal         | `#FFFFFF`     |
| H2 (seções internas) | Tomato Grotesk | `36px`  | `700`  | `46px`      | normal         | `#FFFFFF`     |
| H3 (destaque)        | Tomato Grotesk | `40px`  | `700`  | `46px`      | normal         | `#F9F9F9`     |
| H3 (cards)           | Tomato Grotesk | `24px`  | `700`  | `36px`      | normal         | `#F7F7F7`     |
| H4 (preço)           | Tomato Grotesk | `38px`  | `700`  | `47.5px`    | normal         | `#FFFFFF`     |
| Subtítulo ticket     | Space Grotesk  | `20px`  | `700`  | `24px`      | normal         | `#FFFFFF`     |
| Parágrafo body       | Space Grotesk  | `18px`  | `400`  | `25.2px`    | normal         | `#FFFFFF`     |
| Label seção (badge)  | Space Grotesk  | `13px`  | `700`  | `14px`      | `0.325px`      | `#F7F7F7`     |
| Label LOTE badge     | Space Grotesk  | `12px`  | `700`  | normal      | `0.6px`        | `#FFFFFF`     |
| Nav links            | Space Grotesk  | `18px`  | `500`  | normal      | normal         | `#FFFFFF`     |
| CTA hero button      | Tomato Grotesk | `18px`  | `700`  | tight       | normal         | `#FFFFFF`     |
| CTA button (padrão)  | Tomato Grotesk | `24px`  | `700`  | normal      | normal         | `#FFFFFF`     |
| FAQ label (dark bg)  | Space Grotesk  | `12px`  | `700`  | `18px`      | wide           | `#FF7C12`     |
| Texto small / meta   | Space Grotesk  | `16px`  | `400`  | `24px`      | normal         | `#B5B5B5`     |

> **Detalhe**: Textos em gradiente (ex: "nos próximos anos", "Outlier XP 2025") usam a técnica:
> `bg-gradient-orange-red bg-clip-text text-transparent`

---

# 3. Layout

## Estrutura Geral

A página é construída em **full-width sections** com um **container centralizado** de `max-width: 1380px` e **padding lateral de `96px`** em desktop.

```css
/* Container padrão */
.container {
  max-width: 1380px;
  margin: 0 auto;
  padding-left: 96px;
  padding-right: 96px;
}

/* Equivalente Tailwind */
/* class="container max-w-[1380px] px-24" */
```

## Sistemas de Grid / Flexbox

| Contexto               | Sistema     | Colunas / Direção                        |
|------------------------|-------------|------------------------------------------|
| Navbar                 | Flexbox     | `justify-between`, `items-center`        |
| Hero section           | Flexbox col | `flex-col`, `items-start`, `gap-16`      |
| Speakers 2025 (mobile) | Flexbox row | scroll horizontal `overflow-x-scroll`   |
| Speakers 2025 (desk)   | Grid        | `grid-cols-4`, `gap-5`                   |
| Features (público-alvo)| Grid        | `grid-cols-4`, `gap-5`                   |
| Depoimentos (mobile)   | Flexbox row | scroll horizontal                        |
| Depoimentos (desk)     | Grid        | `grid-cols-4`, `gap-5`                   |
| Ingressos (pricing)    | Grid        | `grid-cols-3`, `gap-8`                   |
| Galeria de fotos       | Grid        | `grid-cols-[36%_1fr_1fr]` irregular      |
| Speaker 2024 (carrossel)| Flexbox    | scroll horizontal `overflow-x-auto`      |
| Local (hotéis)         | Grid        | `grid-cols-2`, `gap-4`                   |
| Footer                 | Grid        | `grid-cols-4`, `gap-16`                  |

## Padding / Margens de Seção

```css
/* Seções padrão */
py-10 md:py-[92px]   /* ~40px mobile / 92px desktop */
py-[42px] md:py-[125px]

/* Seção Hero */
pt-[376px] md:pt-[247px] pb-[33px] md:pb-[70px]

/* Seção ingressos */
py-[74px] md:pb-36

/* FAQ */
py-10 md:py-[144px]
```

## Breakpoints Responsivos (Tailwind padrão)

| Prefixo | Largura mínima | Uso principal                         |
|---------|----------------|---------------------------------------|
| *(base)*| 0px            | Mobile-first                          |
| `md:`   | 768px          | Layout desktop ativado                |
| `lg:`   | 1024px         | Ajustes pontuais em elementos maiores |

---

# 4. Componentes

## Navbar

```
Posição: absolute top-0 left-0 w-screen z-50
Altura total do header: ~105px (inclui padding-top de 56px)
Altura da barra de nav: ~49.5px
Background: transparente (rgba(0,0,0,0))
```

**Estrutura:**
- Logo à esquerda (`/images/brands/logo.svg`, max-width `~151px`)
- Links de navegação ao centro (hidden em mobile, flex em md+): `gap-8`, `font-size: 18px`, `font-weight: 500`, cor branca
- Botão CTA à direita: borda `1px solid #FF7D12`, `border-radius: 9999px`, cor branca, padding `0px` (tamanho controlado pelo inner `px-6 py-3`)

**Links da navbar:** Palestrantes · Depoimentos · Ingressos · Local · FAQ

```html
<!-- Tailwind equivalente -->
<header class="absolute top-0 left-0 w-screen z-50">
  <div class="container max-w-[1380px] flex justify-between pt-8 md:pt-14 px-6 md:px-24">
    <img src="/images/brands/logo.svg" alt="Logo Outlier Experience" />
    <nav class="hidden md:flex items-center gap-8">
      <a class="text-white text-[18px] font-medium font-sans">Palestrantes</a>
      <!-- demais links -->
    </nav>
    <a class="hidden md:inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#FF7D12] text-white font-bold font-tomato text-lg leading-tight">
      Garantir meu ingresso
    </a>
  </div>
</header>
```

> **Scroll behavior**: O header permanece `absolute` (não sticky), ficando visível apenas no topo. Não há mudança de estilo no scroll.

---

## Hero Section

**Background:** imagem `out25-new-bghero.avif` no desktop, `out25_newhero_mob.avif` no mobile. `bg-top bg-no-repeat bg-[length:100%_auto]`

**Imagem de efeito:** `/images/out25-hero-ef.webp` posicionada absolutamente à direita com as fotos dos palestrantes.

```
Layout: flex-col, items-start (desktop), items-center (mobile)
Conteúdo alinhado: esquerda no desktop
Largura do texto: max-w-[541px] aproximadamente
Gap entre elementos: gap-16 (64px) no container
```

**Título:**
- Tag: `<h2>` (tratado visualmente como H1)
- Font: Tomato Grotesk, `30px`, `700`, `line-height: 34.5px`
- Cor: `#FFFFFF`

**Parágrafo descritivo:**
- Font: Space Grotesk, `18px`, `400`, `line-height: 25.2px`
- Cor: `#FFFFFF`
- `text-justify` (alinhamento justificado)

**CTA Button (Hero):**
- Background: `linear-gradient(90deg, #FF7C12, #FF052B)`
- Border-radius: `9999px` (pill)
- Padding: aprox. `16px 48px`
- Font: Tomato Grotesk, `18px`, `700`, branco

**Meta info (data e local):**
- Ícones SVG customizados (calendário `out25_play.svg`, localização)
- Cor do ícone: laranja `#FF7C12`
- Texto: Space Grotesk, `18px`, `400`, branco

---

## Seções Intermediárias

### Seção "O que te trouxe até aqui..." (Seção 1)

- Background: preto puro `#000000`
- `py-10 md:pt-[92px]`
- H2: `36px`, Tomato Grotesk, `700`, branco, texto em 2 linhas
- Span de destaque: `bg-gradient-orange-red bg-clip-text text-transparent`
- Parágrafo: Space Grotesk, `18px`, centralize, max-w ~`60ch`

---

### Seção Palestrantes 2025

- Label de seção: `PALESTRANTES` — Space Grotesk, `13px`, `700`, `#F7F7F7`, uppercase, `letter-spacing: 0.325px`
- H2: `36px`, Tomato Grotesk — "Outlier XP 2025" em gradiente laranja-vermelho

**Cards dos Palestrantes:**
```css
/* Card individual */
border-radius: 5px;
overflow: hidden;
position: relative;
/* Tamanho mobile: max-w-[151px] */
/* Tamanho desktop: max-w-[361px] h-[361px] */
```

- Foto de fundo `object-cover` fill
- Overlay escuro `linear-gradient(to top, #000 0%, transparent 60%)`
- Nome em `font-tomato`, `24px`, `700`, branco, posicionado no canto inferior esquerdo
- Descrição em Space Grotesk, `16px`, `400`, `#B5B5B5`

---

### Seção "O Outlier Experience é o melhor caminho para você que..." (Features/Público-alvo)

- Background: `url('/images/out25-bg-public_small.avif')` (sub-background)
- Grid 4 colunas no desktop, 1 coluna no mobile

**Cards de Features:**
```css
background: rgba(255, 255, 255, 0.05);
border: 1px solid #424242;
border-radius: 15px;
padding: 24px;
display: flex;
flex-direction: column;
align-items: center;
gap: 20px;
```

- Ícone no topo: círculo com blur/orbe dourado, tamanho ~`80px`
  - Imagens: `/images/out25-icon-public01.avif` a `out25-icon-public04.avif`
- Texto centralizado, Space Grotesk, `18px`, `400`

---

### Seção Depoimentos (Testimonials)

- Background: dark com imagem de palco com iluminação laranja/dourada
- H2: `36px`, Tomato Grotesk — span "algumas das histórias de Outliers" em gradiente

**Cards de Depoimento:**
```css
background: #0D0D0D;
border: 1px solid #424242;
border-radius: 12px; /* rounded-xl */
overflow: hidden;
```

- Thumbnail do vídeo no topo (com ícone play centralizado)
  - Imagens: `/images/out25_dep-matheus.avif`, `out25_dep-iuri.avif`, `out25_dep-davy.avif`, `out25_dep-bruno.avif`
  - Ícone play: `/images/out25_play.svg`
- Nome: Tomato Grotesk, `24px`, `700`, branco
- Cargo: Space Grotesk, `16px`, `400`, `#B5B5B5`
- Linha divisória: `1px solid rgba(255,255,255,0.1)`
- Citação: Space Grotesk, `18px`, `400-500`, branco

---

### Seção "12 países" (Países)

- Background: `url('/images/out25-bg-countries_small.webp')` — imagem da Terra vista do espaço
- `bg-top bg-no-repeat`
- Imagem vetorial sobreposta: `/images/vetor-countries-tickets.webp`
- Flags dos países: SVGs individuais em `./images/countrys/[code] - [name].svg`
  - AE, US, AU, UY, PE, BR, PT, PY, AR, PA, ES, CL
  - Tamanho: ~`60px` círculos, exibidos em flex row com gap

---

### Seção Ingressos (Pricing)

- Label: `INGRESSOS` — mesmo estilo dos outros labels
- H2: `36px`, Tomato Grotesk, centralize
- Grid 3 colunas (desktop), flex col (mobile)
- `max-w-[1174px]` para o grid

**Card Pricing (base):**
```css
background: rgba(250, 250, 250, 0.05);
border: 1px solid rgba(250, 250, 250, 0.1);
border-radius: 16px; /* rounded-2xl */
overflow: hidden;
padding-bottom: 30px;
```

**Cabeçalho do Card BACKSTAGE:**
```css
background: linear-gradient(to bottom right, #161616, #373737);
padding: 32px 24px; /* py-8 px-6 */
```
- Foto: `/images/img-backstage-25.webp`

**Cabeçalho do Card VIP:**
```css
background: linear-gradient(90deg, #FF7C12, #FF052B);
padding: 32px 24px;
```
- Mapa de assentos SVG: `/images/out25-img-vip.svg`

**Cabeçalho do Card START:**
```css
background: linear-gradient(90deg, #05B2FF, #1F1BFA);
padding: 32px 24px;
```
- Mapa de assentos SVG: `/images/out25-img-start.svg`

**Badge LOTE:**
```css
background: rgba(255,255,255,0.1) (ou cor da categoria);
border-radius: 4px;
padding: 6px 16px;
font-size: 12px;
font-weight: 700;
letter-spacing: 0.6px;
text-transform: uppercase;
```

**Item de benefício (feature list):**
```css
background: rgba(7,7,7,0.05); /* no fundo branco */
/* ou */
background: rgba(255,255,255,0.05); /* no fundo escuro */
border: 1px solid rgba(255,255,255,0.1);
border-radius: 9999px; /* pill */
padding: 12px 20px;
gap: 12px; /* ícone + texto */
```
- Ícone de check: círculo verde com ✓ branco

---

### Seção Local (Teatro Bradesco)

- Background: `url('/images/out25-bg-loc_small.webp')` — foto interna do teatro
- `bg-black text-white`
- Logo Teatro Bradesco: `/images/teatro-bradesco.webp`
- Mapa: `/images/mapa.avif` — screenshot do Google Maps, `border-radius: 8px`
- Ícone localização: `/images/out25-icon-loc.avif`
- Calendário: `/images/calendario.webp`

**Cards de Hotéis:**
```css
/* Grid 2x2 */
background: rgba(255,255,255,0.05);
border: 1px solid rgba(255,255,255,0.1);
border-radius: 12px;
padding: 24px;
```

---

### Seção Marcas / Patrocinadores

- "Realização:" + Logo Ticto (`/images/brands/ticto.svg`)
- "Apoio:" + logos: TMB, Cademi, John Esperandino, 1K, DLeon (brand logos todos em `/images/brands/`)
- Logos de mídia (Rede TV, G1, IG, CBN, SBT) em row, filtro `grayscale` ou brancos

---

### Seção "Mais do que um evento..." (About 2024)

- Layout **2 colunas**: imagem à esquerda, texto à direita (desktop)
- Grade de fotos (coluna esquerda): 3 imagens sobrepostas/grid
  - `/images/experience-1.webp`, `/images/experience-2.webp`, `/images/experience-3.webp`
- Texto à direita: H3 `40px`, Tomato Grotesk, branco
- Parágrafo: Space Grotesk, `18px`, `400`, `#D9D9D9`

---

### Galeria de Fotos

- Label: `GALERIA DE FOTOS` — mesmo estilo padrão
- Grid irregular: 1 coluna larga (~50%) + 2 colunas menores (desktop)
- Imagens: `gallery-1.avif` a `gallery-6.avif` em `/images/`
- Todas com `border-radius: 8px` e `object-cover`

---

### Seção Contatos Oficiais

- Badge pill: `CONTATOS OFICIAIS`
- Ícone de verificação azul (badge trust): emoji/SVG
- H3: `40px`, Tomato Grotesk, branco
- Cards de contato:
  ```css
  border-top: 1px solid rgba(255,255,255,0.1);
  padding: 24px 0;
  ```
- Ícone Instagram: `/images/out25-contacts-insta.svg`
- Ícone WhatsApp: `/images/out25-contacts-whatsapp.svg`
- Mockup de celular: `/images/out25-mockup-contacts.webp`
- Números em destaque laranja `#FF7C12`

---

### Seção Palestrantes 2024 (carrossel)

- Label: `PALESTRANTES`
- H3: `40px` aprox., centralize
- Carrossel horizontal com `overflow-x-auto`, `scroll-snap-type: x mandatory`
- Cards com fotos em P&B (grayscale) ou coloridas, `border-radius: 8px`
  - Imagens em `/images/speakers-2024/[nome].webp`
- Nome: Tomato Grotesk, `24px`, `700`, branco
- Cargo: Space Grotesk, `16px`, `400`, `#B5B5B5`

---

### Seção FAQ

- Background: `#FFFFFF` (único section branco)
- `py-10 md:py-[144px]`
- Badge: `FAQ` — `background: rgba(7,7,7,0.05)`, `border: 1px solid rgba(7,7,7,0.1)`, `border-radius: 209px`
- H3: Tomato Grotesk, `40px`, `700`, dark (`#131212`)
- Layout 2 colunas desktop: esquerda = botão WhatsApp + info; direita = accordion
- Accordion (Radix UI):
  ```css
  /* Item trigger */
  border-bottom: 1px solid rgba(0,0,0,0.1);
  padding: 24px 0;
  font-family: Tomato Grotesk;
  font-size: 18px;
  font-weight: 700;
  color: #131212;
  ```
- Botão "Fale com a gente": gradiente laranja-vermelho, `border-radius: 9999px`

---

### Seção WhatsApp CTA (Grupo)

- Background: `linear-gradient(to bottom, #000000, #201206)`
- Badge: `GRUPO WHATSAPP` pill
- H3: `40px`, Tomato Grotesk, branco
- Botão CTA grande com ícone WhatsApp

---

### Footer

- Background: `#000000`
- Padding: `py-[92px]`
- Grid 4 colunas (desktop): Logo+social | Fale com comercial | Fale com suporte | Outros
- Logo footer: `/images/brands/logo.svg`
- Ícones sociais: círculos com borda `1px solid rgba(255,255,255,0.2)`, `border-radius: 50%`
- Links de suporte em laranja `#FF7C12`
- Copyright: Space Grotesk, `14px`, `400`, `#B5B5B5`
- Linha divisória no top: `1px solid rgba(255,255,255,0.1)`

---

## Botões

### CTA Principal (gradient)

```css
/* .btn-cta */
background: linear-gradient(90deg, #FF7C12, #FF052B);
border-radius: 9999px;
padding: 16px 24px;
font-family: "Tomato Grotesk";
font-size: 24px;
font-weight: 700;
color: #FFFFFF;
border: none;
cursor: pointer;
display: inline-flex;
align-items: center;
justify-content: center;
gap: 8px; /* para ícone de seta */
```

```html
<!-- Tailwind -->
<button class="font-tomato inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-gradient-orange-red text-white font-bold text-2xl">
  Garantir meu ingresso
  <span>↗</span>
</button>
```

**Hover:** Sem transformação explícita detectada. Presumir `opacity: 0.9` ou `brightness: 1.1`.

### Botão Outline (nav CTA)

```css
background: transparent;
border: 1px solid #FF7D12;
border-radius: 9999px;
padding: 10px 20px;
font-size: 18px;
font-weight: 700;
color: #FFFFFF;
```

### Botão Secundário ("Fale com a gente", FAQ)

```css
/* Mesmo gradiente, tamanho menor */
background: linear-gradient(90deg, #FF7C12, #FF052B);
border-radius: 9999px;
padding: 14px 28px;
font-size: 18px;
font-weight: 700;
```

### Botão WhatsApp Flutuante

```css
position: fixed;
bottom: 16px;
right: 16px;
z-index: 50;
background: #00BB2D;
border-radius: 88px;
padding: 6px 16px;
```

---

## Inputs e Formulários

Não há formulários de input na página. A única "ação" é o CTA de redirecionamento para compra via botões.

---

# 5. CSS / Tailwind Equivalente

## Configuração Tailwind Customizada

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        tomato: ['"Tomato Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-orange-red': 'linear-gradient(90deg, #FF7C12, #FF052B)',
        'gradient-blue-blue': 'linear-gradient(90deg, #05B2FF, #1F1BFA)',
        'gradient-backstage': 'linear-gradient(to bottom right, #161616, #373737)',
        'hero-desktop': "url('/images/out25-new-bghero.avif')",
        'hero-mobile': "url('/images/out25_newhero_mob.avif')",
        'bg-countries': "url('/images/out25-bg-countries_small.webp')",
        'bg-location': "url('/images/out25-bg-loc_small.webp')",
        'bg-public': "url('/images/out25-bg-public_small.avif')",
      },
      borderRadius: {
        'pill': '9999px',
      },
      maxWidth: {
        'container': '1380px',
      },
    },
  },
}
```

## Classes Chave

```html
<!-- Seção padrão dark -->
<section class="py-10 md:py-[92px] bg-black text-white">
  <div class="container max-w-[1380px] mx-auto px-6 md:px-24">
    <!-- conteúdo -->
  </div>
</section>

<!-- Label de seção -->
<span class="text-[#f7f7f7] text-[13px] font-bold font-sans uppercase leading-[14px] tracking-wide">
  PALESTRANTES
</span>

<!-- Título com gradiente -->
<h2 class="font-tomato text-[36px] font-bold leading-[46px] text-white">
  Veja quem já confirmou 
  <span class="bg-gradient-orange-red bg-clip-text text-transparent">presença no Outlier XP 2025</span>
</h2>

<!-- Card de feature -->
<div class="w-1/4 rounded-[15px] flex flex-col p-6 bg-white/5 items-center gap-[20px] border border-[#424242]">
  <!-- ícone + texto -->
</div>

<!-- Card de depoimento -->
<div class="flex-1 flex flex-col pb-8 bg-[#0D0D0D] rounded-xl border border-[#424242] gap-8 overflow-hidden">
  <!-- thumbnail + info -->
</div>

<!-- Card pricing base -->
<div class="flex-1 relative rounded-2xl overflow-hidden border border-gray-300/10 pb-[30px] bg-gray-300/5">
  <!-- header + benefits + cta -->
</div>

<!-- Badge pill (dark section) -->
<div class="inline-block text-center font-sans py-1.5 px-4 text-[12px] font-bold leading-[18px] tracking-wide uppercase rounded-[209px] border bg-gray-300/5 border-white/10">
  GRUPO WHATSAPP
</div>

<!-- Badge pill (light section / FAQ) -->
<div class="inline-block text-center font-sans py-1.5 px-4 text-[12px] font-bold leading-[18px] tracking-wide uppercase rounded-[209px] border bg-[#070707]/5 border-[#070707]/10">
  FAQ
</div>
```

---

# 6. Tokens de Design

```css
:root {
  /* === CORES PRIMÁRIAS === */
  --primary: #FF7C12;
  --primary-end: #FF052B;
  --secondary: #05B2FF;
  --secondary-end: #1F1BFA;

  /* === BACKGROUNDS === */
  --background: #000000;
  --background-card: #0D0D0D;
  --background-card-subtle: rgba(250, 250, 250, 0.05);
  --background-faq: #FFFFFF;
  --background-footer-from: #000000;
  --background-footer-to: #201206;
  --background-overlay: rgba(0, 0, 0, 0.5);

  /* === TEXTO === */
  --text: #FFFFFF;
  --text-secondary: #F7F7F7;
  --text-muted: #B5B5B5;
  --text-dark: #131212;
  --text-accent: #FF7C12;

  /* === BORDAS === */
  --border: #424242;
  --border-subtle: rgba(255, 255, 255, 0.1);
  --border-dark: rgba(7, 7, 7, 0.1);

  /* === GRADIENTES === */
  --gradient-cta: linear-gradient(90deg, #FF7C12, #FF052B);
  --gradient-start: linear-gradient(90deg, #05B2FF, #1F1BFA);
  --gradient-backstage: linear-gradient(to bottom right, #161616, #373737);
  --gradient-footer: linear-gradient(to bottom, #000000, #201206);
  --gradient-text: linear-gradient(90deg, #FF7C12, #FF052B);

  /* === TIPOGRAFIA === */
  --font-heading: "Tomato Grotesk", sans-serif;
  --font-body: "Space Grotesk", sans-serif;
  --font-size-h1: 40px;
  --font-size-h2: 36px;
  --font-size-h2-hero: 30px;
  --font-size-h3: 24px;
  --font-size-body: 18px;
  --font-size-small: 16px;
  --font-size-label: 13px;
  --font-size-badge: 12px;
  --line-height-heading: 46px;
  --line-height-body: 1.4;

  /* === RAIOS === */
  --radius-card: 15px;
  --radius-card-large: 16px;
  --radius-pill: 9999px;
  --radius-badge: 209px;
  --radius-sm: 5px;

  /* === ESPAÇAMENTO === */
  --container-max: 1380px;
  --container-padding: 96px;
  --section-gap-mobile: 40px;
  --section-gap-desktop: 92px;

  /* === SUPORTE === */
  --whatsapp: #00BB2D;
  --gold-light: rgb(243, 222, 169);
  --gold-dark: rgb(185, 168, 106);
}
```

---

# 7. Mapeamento Completo de Imagens

> Base URL: `https://lp3.outlierxp.com.br`

Continuação da documentação MDX — **Seção 7: Mapeamento Completo de Imagens**:

---

```mdx
---
title: "Outlier Experience 2025 — Mapeamento de Imagens (continuação)"
---

# 7. Mapeamento Completo de Imagens

> Base URL: `https://lp3.outlierxp.com.br`
> Total de imagens únicas: **83**

---

## 🔝 Navbar

| Imagem | Caminho | Localização na Página |
|--------|---------|----------------------|
| Logo Outlier Experience | `/images/brands/logo.svg` | Navbar topo esquerdo + Footer |

---

## 🦸 Hero Section (Seção 0)

| Imagem | Caminho | Localização |
|--------|---------|-------------|
| Background desktop (AVIF) | `/images/out25-new-bghero.avif` | `background-image` da `<section>` hero |
| Background mobile (AVIF) | `/images/out25_newhero_mob.avif` | `background-image` mobile da `<section>` hero |
| Efeito/foto dos palestrantes | `/images/out25-hero-ef.webp` | `<img>` absoluta, canto direito do hero |

```html
<!-- Uso correto no hero -->
<section class="relative md:bg-[url('/images/out25-new-bghero.avif')] 
                bg-[url('/images/out25_newhero_mob.avif')] 
                bg-top bg-no-repeat bg-[length:100%_auto]">
  <!-- imagem de efeito sobreposta -->
  <img 
    src="https://lp3.outlierxp.com.br/images/out25-hero-ef.webp" 
    alt="Palestrantes Outlier XP 2025"
    class="absolute right-0 top-0 h-full object-cover object-top"
  />
</section>
```

---

## 👥 Palestrantes 2025 (Seção 2)

| Nome | Caminho da Imagem | Localização |
|------|-------------------|-------------|
| Renato Moreira | `/images/out25_renato_moreira.avif` | Card palestrante 2025 |
| Thiago Finch | `/images/out25_thiago_finch.avif` | Card palestrante 2025 |
| Surpresa | `/images/out25_surpresa.avif` | Card palestrante 2025 (silhueta) |
| Lúcio Artes | `/images/out25_lucio_artes.avif` | Card palestrante 2025 |
| Rafael Marques | `/images/out25_rafael_marques.avif` | Card palestrante 2025 |
| Gregory Baler | `/images/out25_gregory_baler.avif` | Card palestrante 2025 |
| Joao Adolfo | `/images/out25_joao_adolfo.avif` | Card palestrante 2025 |
| Rodrigo Volponi | `/images/out25_rodrigo_volponi.avif` | Card palestrante 2025 |

```html
<!-- Estrutura de cada card de palestrante -->
<div class="relative flex flex-col rounded-[5px] overflow-hidden 
            max-w-[151px] w-full md:max-w-[361px] md:h-[361px]">
  <img 
    src="https://lp3.outlierxp.com.br/images/out25_renato_moreira.avif"
    alt="Renato Moreira"
    class="absolute inset-0 w-full h-full object-cover object-top"
  />
  <!-- overlay gradiente -->
  <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
  <!-- conteúdo -->
  <div class="relative z-10 mt-auto p-4">
    <h3 class="font-tomato text-[24px] font-bold text-white">Renato Moreira</h3>
    <p class="font-sans text-[16px] text-[#B5B5B5]">Cofounder da Ticto...</p>
  </div>
</div>
```

---

## 🎯 Ícones de Features / Público-Alvo (Seção 3)

| Ícone | Caminho | Localização |
|-------|---------|-------------|
| Ícone público 01 (QR/digital) | `/images/out25-icon-public01.avif` | Card feature 1 — iniciar no digital |
| Ícone público 02 (vendas/BD) | `/images/out25-icon-public02.avif` | Card feature 2 — aumentar vendas |
| Ícone público 03 (conexões) | `/images/out25-icon-public03.avif` | Card feature 3 — conexões estratégicas |
| Ícone público 04 (IA/tech) | `/images/out25-icon-public04.avif` | Card feature 4 — tendências de IA |
| Background da seção | `/images/out25-bg-public_small.avif` | `background-image` da div wrapper da seção 3 |

```html
<!-- Ícone com orbe dourado (efeito visual) -->
<div class="relative w-[80px] h-[80px] flex items-center justify-center">
  <!-- orbe dourado atrás -->
  <div class="absolute inset-0 rounded-full 
    bg-[linear-gradient(to_right,rgb(243,222,169)_0%,#fff_49%,rgb(185,168,106)_100%)] 
    opacity-20 blur-md" />
  <img 
    src="https://lp3.outlierxp.com.br/images/out25-icon-public01.avif"
    alt="Ícone digital"
    class="relative z-10 w-12 h-12 object-contain"
  />
</div>
```

---

## 💬 Depoimentos (Seção 4)

| Nome | Caminho da Thumbnail | Localização |
|------|---------------------|-------------|
| Matheus Borges | `/images/out25_dep-matheus.avif` | Thumbnail do card de vídeo |
| Iuri Meira | `/images/out25_dep-iuri.avif` | Thumbnail do card de vídeo |
| Davy Barros | `/images/out25_dep-davy.avif` | Thumbnail do card de vídeo |
| Bruno Aguiar | `/images/out25_dep-bruno.avif` | Thumbnail do card de vídeo |
| Ícone Play (overlay desktop) | `/images/out25_play.svg` | Absoluto centralizado sobre thumbnail, desktop |
| Background Play (mobile) | `/images/out25-bg-play.avif` | `block md:hidden`, cobre toda a área da thumbnail no mobile |

```html
<!-- Estrutura do card de vídeo de depoimento -->
<div class="flex-1 flex flex-col pb-8 bg-[#0D0D0D] rounded-xl border border-[#424242] gap-8 overflow-hidden">
  <!-- Thumbnail área -->
  <div class="relative w-full h-[176px] cursor-pointer">
    <!-- Thumbnail desktop (next/image) -->
    <img 
      src="https://lp3.outlierxp.com.br/images/out25_dep-matheus.avif"
      alt="Capa do vídeo de Matheus Borges"
      class="absolute inset-0 w-full h-full object-cover hidden md:block"
    />
    <!-- Overlay play desktop -->
    <div class="hidden md:flex absolute w-full h-full bg-black/50 items-center justify-center">
      <img src="https://lp3.outlierxp.com.br/images/out25_play.svg" alt="Play" class="w-12 h-12" />
    </div>
    <!-- Background play mobile -->
    <img 
      src="https://lp3.outlierxp.com.br/images/out25-bg-play.avif"
      alt="YouTube Thumb player"
      class="block md:hidden absolute h-full w-full object-cover"
    />
  </div>
  <!-- Info do depoente -->
  <div class="px-6 flex flex-col gap-2">
    <p class="font-tomato text-[24px] font-bold text-white">Matheus Borges</p>
    <p class="font-sans text-[16px] text-[#B5B5B5]">Mentor e Infoprodutor</p>
    <hr class="border-white/10 my-2" />
    <p class="font-sans text-[18px] font-medium text-white">
      "Com a Ticto meus resultados cresceram exponencialmente"
    </p>
  </div>
</div>
```

---

## 🌎 Seção 12 Países (Seção 5)

| Imagem | Caminho | Localização |
|--------|---------|-------------|
| Background Terra/espaço | `/images/out25-bg-countries_small.webp` | `background-image` da `<section>` |
| Vetor decorativo tickets | `/images/vetor-countries-tickets.webp` | Imagem absoluta na seção |

**Flags dos países (SVGs):**

| País | Caminho |
|------|---------|
| Emirados Árabes Unidos | `./images/countrys/AE - United Arab Emirates.svg` |
| Estados Unidos | `./images/countrys/US - United States.svg` |
| Austrália | `./images/countrys/AU - Australia.svg` |
| Uruguai | `./images/countrys/UY - Uruguay.svg` |
| Peru | `./images/countrys/PE - Peru.svg` |
| Brasil | `./images/countrys/BR - Brazil.svg` |
| Portugal | `./images/countrys/PT - Portugal.svg` |
| Paraguai | `./images/countrys/PY - Paraguay.svg` |
| Argentina | `./images/countrys/AR - Argentina.svg` |
| Panamá | `./images/countrys/PA - Panama.svg` |
| Espanha | `./images/countrys/ES - Spain.svg` |
| Chile | `./images/countrys/CL - Chile.svg` |

```html
<!-- Estrutura das flags -->
<div class="flex flex-row flex-wrap justify-center gap-4">
  <img src="https://lp3.outlierxp.com.br/images/countrys/BR - Brazil.svg" 
       alt="Bandeira Brazil" 
       class="w-[60px] h-[60px] rounded-full object-cover" />
  <!-- repetir para cada país -->
</div>
```

---

## 🎟️ Ingressos / Pricing (Seção 6)

| Imagem | Caminho | Localização |
|--------|---------|-------------|
| Foto backstage (camarins) | `/images/img-backstage-25.webp` | Imagem no corpo do card BACKSTAGE |
| Mapa de assentos VIP (SVG) | `/images/out25-img-vip.svg` | Imagem no cabeçalho do card VIP |
| Mapa de assentos START (SVG) | `/images/out25-img-start.svg` | Imagem no cabeçalho do card START |

```html
<!-- Card VIP — estrutura completa -->
<div class="flex-1 relative rounded-2xl overflow-hidden border border-gray-300/10 pb-[30px] bg-gray-300/5">
  <!-- Header VIP com gradiente laranja -->
  <div class="flex items-center justify-between py-8 px-6 text-white bg-gradient-orange-red">
    <div>
      <span class="font-bold uppercase text-[20px]">VIP</span>
    </div>
    <span class="py-1.5 px-4 text-white font-sans text-xs font-bold tracking-[0.6px] uppercase rounded bg-white/20">
      LOTE 01
    </span>
  </div>
  <!-- Mapa de assentos -->
  <div class="flex justify-center py-6">
    <img src="https://lp3.outlierxp.com.br/images/out25-img-vip.svg" 
         alt="VIP" class="w-full max-w-[300px]" />
  </div>
  <!-- Descrição + benefícios + botão -->
</div>
```

---

## 📍 Local / Teatro Bradesco (Seção 7)

| Imagem | Caminho | Localização |
|--------|---------|-------------|
| Background teatro (interior) | `/images/out25-bg-loc_small.webp` | `background-image` da `<section>` local |
| Logo Teatro Bradesco | `/images/teatro-bradesco.webp` | Lado esquerdo da seção |
| Ícone localização | `/images/out25-icon-loc.avif` | Antes do endereço "29 e 30/09..." |
| Calendário ícone | `/images/calendario.webp` | Antes da data |
| Mapa (Google Maps screenshot) | `/images/mapa.avif` | Dentro do card esquerdo, abaixo do texto |

```html
<!-- Seção local -->
<section class="bg-black text-white relative py-[72px] md:pt-[104px] 
                bg-top bg-no-repeat bg-[length:100%_auto]"
         style="background-image: url('https://lp3.outlierxp.com.br/images/out25-bg-loc_small.webp')">
  <div class="container max-w-[1380px] mx-auto px-6 md:px-24 grid md:grid-cols-2 gap-16">
    <!-- Coluna esquerda -->
    <div class="flex flex-col gap-6">
      <img src="https://lp3.outlierxp.com.br/images/teatro-bradesco.webp" 
           alt="Teatro Bradesco" class="w-[200px]" />
      <!-- texto -->
      <img src="https://lp3.outlierxp.com.br/images/mapa.avif" 
           alt="Mapa Teatro Bradesco" class="w-full rounded-lg" />
      <div class="flex items-center gap-3">
        <img src="https://lp3.outlierxp.com.br/images/calendario.webp" alt="" class="w-5 h-5" />
        <span>29 e 30/09 e 01/10</span>
      </div>
    </div>
    <!-- Coluna direita: grid de hotéis -->
  </div>
</section>
```

---

## 🏢 Marcas / Patrocinadores (Seção 8)

| Logo | Caminho | Categoria |
|------|---------|-----------|
| Ticto | `/images/brands/ticto.svg` | Realização |
| TMB | `/images/brands/tmb.svg` | Apoio |
| Cademi | `/images/brands/cademi.svg` | Apoio |
| John Esperandino | `/images/brands/jhon.webp` | Apoio |
| 1K | `/images/brands/k.webp` | Apoio |
| DLeon | `/images/brands/dleon.webp` | Apoio |
| Rede TV | `/images/brands/redetv.svg` | Mídia |
| G1 | `/images/brands/g1.svg` | Mídia |
| IG | `/images/brands/ig.svg` | Mídia |
| CBN | `/images/brands/cbn.png` | Mídia |
| SBT | `/images/brands/sbt.png` | Mídia |

---

## 🎬 Seção "Mais do que um evento..." / Experience 2024 (Seção 9)

| Imagem | Caminho | Localização |
|--------|---------|-------------|
| Foto experiência 1 | `/images/experience-1.webp` | Grade de fotos, coluna esquerda, posição 1 |
| Foto experiência 2 | `/images/experience-2.webp` | Grade de fotos, coluna esquerda, posição 2 |
| Foto experiência 3 | `/images/experience-3.webp` | Grade de fotos, coluna esquerda, posição 3 |

```html
<!-- Layout 2 colunas: fotos + texto -->
<section class="py-10 md:py-[125px]">
  <div class="container max-w-[1380px] mx-auto px-6 md:px-24 flex flex-col md:flex-row gap-16 items-center">
    <!-- Coluna esquerda: grade de fotos -->
    <div class="flex flex-col gap-3 w-full md:w-1/2">
      <img src="https://lp3.outlierxp.com.br/images/experience-1.webp" 
           alt="Experiência Outlier 2024" class="w-full rounded-lg object-cover" />
      <div class="grid grid-cols-2 gap-3">
        <img src="https://lp3.outlierxp.com.br/images/experience-2.webp" 
             alt="" class="rounded-lg object-cover" />
        <img src="https://lp3.outlierxp.com.br/images/experience-3.webp" 
             alt="" class="rounded-lg object-cover" />
      </div>
    </div>
    <!-- Coluna direita: texto -->
    <div class="flex flex-col gap-6 w-full md:w-1/2">
      <h3 class="font-tomato text-[40px] font-bold text-white leading-[46px]">
        Mais do que um evento tradicional, um show cinematográfico à parte!
      </h3>
      <!-- parágrafos -->
    </div>
  </div>
</section>
```

---

## 📸 Galeria de Fotos (Seção 10)

| Imagem | Caminho | Localização no grid |
|--------|---------|---------------------|
| Galeria 1 | `/images/gallery-1.avif` | Coluna grande esquerda (span 2 rows) |
| Galeria 2 | `/images/gallery-2.avif` | Coluna direita topo |
| Galeria 3 | `/images/gallery-3.avif` | Coluna direita centro |
| Galeria 4 | `/images/gallery-4.avif` | Coluna esquerda segunda linha |
| Galeria 5 | `/images/gallery-5.avif` | Coluna centro segunda linha |
| Galeria 6 | `/images/gallery-6.avif` | Coluna direita segunda linha |

```html
<!-- Grid irregular da galeria -->
<div class="grid grid-cols-3 gap-3 md:gap-4">
  <!-- Imagem grande (span 2 rows) -->
  <div class="row-span-2">
    <img src="https://lp3.outlierxp.com.br/images/gallery-1.avif" 
         alt="Experiência Outlier" class="w-full h-full rounded-lg object-cover" />
  </div>
  <img src="https://lp3.outlierxp.com.br/images/gallery-2.avif" 
       alt="" class="rounded-lg object-cover w-full aspect-square" />
  <img src="https://lp3.outlierxp.com.br/images/gallery-3.avif" 
       alt="" class="rounded-lg object-cover w-full aspect-square" />
  <img src="https://lp3.outlierxp.com.br/images/gallery-4.avif" 
       alt="" class="rounded-lg object-cover w-full aspect-square" />
  <img src="https://lp3.outlierxp.com.br/images/gallery-5.avif" 
       alt="" class="rounded-lg object-cover w-full aspect-square" />
  <img src="https://lp3.outlierxp.com.br/images/gallery-6.avif" 
       alt="" class="rounded-lg object-cover w-full aspect-square" />
</div>
```

---

## 📞 Contatos Oficiais (Seção 11)

| Imagem | Caminho | Localização |
|--------|---------|-------------|
| Ícone check (contatos) | `/images/out25-check-contacts.svg` | Decorativo na seção |
| Ícone Instagram | `/images/out25-contacts-insta.svg` | Antes do @tictobrasil e @outlierxp |
| Ícone WhatsApp | `/images/out25-contacts-whatsapp.svg` | Antes do link da Comunidade |
| Mockup celular com app | `/images/out25-mockup-contacts.webp` | Lado direito da seção |
| Ícone seta link | `/images/out25-arrow-link.svg` | Após links do footer "Outros" |

---

## 🎤 Palestrantes 2024 (Carrossel — Seção 12)

Todas as imagens ficam em `/images/speakers-2024/[nome].webp`:

| Nome | Caminho |
|------|---------|
| Thiago Finch | `/images/speakers-2024/thiago-finch.webp` |
| Renato Moreira | `/images/speakers-2024/renato-moreira.webp` |
| Alan Nicolas | `/images/speakers-2024/alan-nicolas.webp` |
| Henrique Marinho | `/images/speakers-2024/henrique-marinho.webp` |
| Rafael Marques | `/images/speakers-2024/rafael-marques.webp` |
| Paulo Lacerda | `/images/speakers-2024/paulo-lacerda.webp` |
| Bruno Tassitani | `/images/speakers-2024/bruno-tassitani.webp` |
| Eduardo Heluany | `/images/speakers-2024/eduardo-heluany.webp` |
| Carolina Diniz | `/images/speakers-2024/carolina-diniz.webp` |
| Isis Moreira | `/images/speakers-2024/isis-moreira.webp` |
| Valter Azevedo | `/images/speakers-2024/valter-azevedo.webp` |
| Julia Doorman | `/images/speakers-2024/julia-doorman.webp` |
| Elainne Ourives | `/images/speakers-2024/elainne-ourives.webp` |
| Will Arnhold | `/images/speakers-2024/will-arnhold.webp` |
| Cláudio Camozzi | `/images/speakers-2024/claudio-camozzi.webp` |
| Marília Miranda | `/images/speakers-2024/marilia-miranda.webp` |
| Renato Torres | `/images/speakers-2024/renato-torres.webp` |

---

## 🔚 Footer

| Imagem | Caminho | Localização |
|--------|---------|-------------|
| Logo Outlier Experience | `/images/brands/logo.svg` | Canto superior esquerdo do footer |
| WhatsApp (seção final) | `/images/whatsapp.svg` | Seção CTA "Não perca nenhuma novidade" |

---

# 8. Estrutura Completa da Página (Ordem das Seções)

```
1. <header>          → Navbar absoluta transparente
2. <section 0>       → Hero — bg imagem, texto + CTA + palestrantes
3. <section 1>       → "O que te trouxe até aqui não vai funcionar..."
4. <section 2>       → Palestrantes 2025 (grid/carrossel)
5. <section 3>       → "O Outlier Experience é o melhor caminho..." (features)
6. <section 4>       → Depoimentos / Histórias de Outliers
7. <section 5>       → "12 países" + flags (bg Terra)
8. <section 6>       → Ingressos (3 cards: BACKSTAGE / VIP / START)
9. <section 7>       → Local (Teatro Bradesco + hotéis)
10. <section 8>      → Marcas / Patrocinadores
11. <section 9>      → "Mais do que um evento..." / About 2024
12. <section 10>     → Galeria de fotos
13. <section 11>     → Contatos Oficiais
14. <section 12>     → Palestrantes 2024 (carrossel horizontal)
15. <section 13>     → FAQ (bg branco, Radix Accordion)
16. <section 14>     → Grupo WhatsApp CTA (gradient dark)
17. <footer>         → Links, contatos, copyright
```

---

# 9. Notas de Implementação

**Next.js Image:** Todas as imagens de conteúdo usam `next/image` com otimização automática. Ao recriar fora do Next.js, use as URLs diretas com `lp3.outlierxp.com.br` como base.

**Fontes customizadas:**
- `Tomato Grotesk` — fonte proprietária, não disponível no Google Fonts. Alternativa próxima: **Plus Jakarta Sans** ou **Figtree** com `font-weight: 700`.
- `Space Grotesk` — disponível no Google Fonts: `https://fonts.google.com/specimen/Space+Grotesk`

**Glassmorphism pattern:**
```css
/* Usado em cards de features e pricing */
background: rgba(250, 250, 250, 0.05);
border: 1px solid rgba(250, 250, 250, 0.1);
backdrop-filter: blur(670px); /* valor extremo — efeito sutil */
```

**Scroll horizontal dos carrosséis:**
```css
/* Palestrantes 2025 e Depoimentos em mobile */
display: flex;
overflow-x: auto;
scroll-snap-type: x mandatory;
-webkit-overflow-scrolling: touch;
/* Ocultar scrollbar */
scrollbar-width: none;
-ms-overflow-style: none;
```

**Texto com gradiente:**
```css
/* "nos próximos anos", "Outlier XP 2025", etc. */
background: linear-gradient(90deg, #FF7C12, #FF052B);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
color: transparent;
```

**WhatsApp flutuante:**
```html
<a href="https://wa.me/5519920050596" 
   class="opacity-100 bottom-4 fixed right-4 z-50 lg:flex items-center p-1.5 
          bg-[#00BB2D] rounded-[88px] shadow-lg">
  <img src="/images/whatsapp.svg" alt="WhatsApp" class="w-8 h-8" />
</a>
```
```

---

Isso completa a documentação MDX. Aqui está um resumo do que foi coberto:

**O que você tem agora para recriar com 100% de fidelidade:**

1. **Design System completo** com todas as cores exatas em RGB/Hex, gradientes pixel-perfect e tokens CSS prontos
2. **Tipografia detalhada** com as 2 fontes (`Tomato Grotesk` + `Space Grotesk`), tamanhos, pesos e line-heights de cada elemento
3. **Layout documentado** — container de 1380px, padding lateral de 96px, todos os grids e flexboxes identificados
4. **83 imagens únicas** com caminhos exatos e contexto de onde cada uma aparece na página
5. **4 background-images** das seções identificadas com suas URLs completas
6. **Todos os componentes** (navbar, hero, cards, pricing, FAQ accordion, footer) com classes Tailwind equivalentes e exemplos de HTML
7. **Tokens CSS** prontos para colar no `:root` do seu projeto
8. **Ordem das 15 seções** da página documentada sequencialmente

Aqui está a descrição visual completa em linguagem natural de **todas as seções** da landing page, baseada nas screenshots capturadas:

---

# Descrição Visual Completa — Outlier Experience 2025

---

## 00. Elemento Flutuante — Botão WhatsApp

No canto inferior direito da tela, fixado na viewport independente do scroll, existe um botão circular verde-vibrante (cor `#00BB2D`). Ele tem formato de pílula arredondada e contém dentro o ícone branco do WhatsApp. O botão fica sempre visível em todas as seções da página, funcionando como atalho de suporte rápido. Em desktop ele aparece como pílula com ícone e algum texto; em mobile se reduz ao ícone.

---

## 01. Navbar

A navbar está posicionada de forma **absoluta** sobre o topo da página, sem background — ela flutua transparente sobre o hero. Não é sticky, ou seja, desaparece ao rolar a página para baixo.

O layout é horizontal com três blocos: à esquerda o logo, ao centro os links de navegação, e à direita o botão CTA.

**Logo:** Fica no canto esquerdo. É uma marca branca composta por um símbolo geométrico (dois quadrados sobrepostos em formato de diamante, lembrando o ícone do Outlier) seguido da palavra "outlier" em letras minúsculas espessas, e abaixo em letras menores e mais finas a palavra "EXPERIENCE". O conjunto tem visual minimalista e elegante, todo em branco sobre o fundo escuro da imagem do hero.

**Links centrais:** Cinco links de texto simples em branco — "Palestrantes", "Depoimentos", "Ingressos", "Local" e "FAQ" — espaçados com bastante gap entre eles (cerca de 32px). A fonte é leve, tamanho médio (18px), sem decorações. Em mobile esses links desaparecem.

**Botão CTA direito:** Um botão de borda arredondada (pílula) com borda laranja fina (`#FF7D12`), fundo transparente e texto "Garantir meu ingresso" em branco e negrito. Em mobile esse botão some e é substituído pelo botão da hero.

---

## 02. Hero Section

A seção ocupa toda a largura e altura da tela ao carregar a página. O fundo é uma **fotografia de alta qualidade** mostrando um ambiente de evento cinematográfico: iluminação dramática em tons de laranja, amarelo e vermelho-escuro, com luzes de refletores e uma atmosfera de palco imponente.

Sobre esse fundo escuro e quente, no lado esquerdo da tela está o conteúdo textual principal, e no lado direito uma grande imagem em recorte (foto com fundo removido) dos palestrantes confirmados — três figuras masculinas bem vestidas em trajes sociais e de gala, capturadas em poses expressivas e dinâmicas, como se estivessem no palco. A imagem tem qualidade editorial e tom dramático.

**Conteúdo textual (lado esquerdo):**
- Título grande e bold em branco: *"Mergulhe na nova era do marketing digital e lidere a revolução que está para começar!"* — ocupa cerca de 3 linhas, fonte grossa (Tomato Grotesk), com impacto visual forte.
- Abaixo do título, um parágrafo de apoio em fonte menor e peso regular, também branco, com texto justificado explicando brevemente o evento.
- Em seguida, um **botão CTA principal** laranja com bordas bem arredondadas (pílula) e texto "Garantir meu ingresso" em branco e negrito. O botão usa gradiente do laranja (#FF7C12) para o vermelho (#FF052B) da esquerda para a direita. É grande, generoso em padding.
- Abaixo do botão, duas linhas de meta-informação com ícones laranjas à esquerda:
  - Ícone de calendário + "29, 30 de setembro e 01 de outubro"
  - Ícone de pin de localização + "Teatro Bradesco - São Paulo"

O espaçamento entre todos esses elementos é generoso, com respiração visual clara. O conjunto ocupa o terço/metade esquerdo da tela no desktop.

---

## 03. Seção "O que te trouxe até aqui..." + Vídeo

Essa seção fica imediatamente abaixo do hero, com fundo completamente preto. Tem dois blocos: texto no topo centralizados e um player de vídeo grande logo abaixo.

**Bloco de texto:** Centralizado na página, o título tem duas linhas:
- Linha 1-2: "O que te trouxe até aqui não vai funcionar" em branco, fonte grande e bold.
- As palavras **"nos próximos anos"** aparecem na mesma linha mas com um gradiente laranja-vermelho aplicado ao texto (não ao fundo), criando um contraste visual intenso. É o primeiro uso da técnica de texto em gradiente na página.
- Logo abaixo, um parágrafo centralizado menor em branco: *"A nova era começou silenciosamente — e só quem estiver no OutlierXP vai saber como lucrar com ela."*

O espaçamento entre o texto e o vídeo é amplo (cerca de 200px de altura vazia), o que dá peso e respiro ao título.

**Player de vídeo:** Uma imagem thumbnail de vídeo de largura quase total (de borda a borda com pequenas margens), com `border-radius` mínimo. A imagem mostra um **collage em preto e branco** de múltiplos palestrantes famosos do marketing digital brasileiro, fotografados em poses expressivas, montados de forma artística com iluminação dramática. No centro da imagem está o logo do Outlier Experience em branco. Sobre a imagem há um botão de play circular (círculo branco semitransparente com triângulo de play) centralizado, indicando que o vídeo é clicável.

---

## 04. Seção Palestrantes 2025

Fundo preto puro. Começa com dois elementos de cabeçalho centralizados:

- **Label de seção:** O texto "PALESTRANTES" aparece em letras muito pequenas (13px), uppercase, espaçamento entre letras (letter-spacing), peso bold, em branco — funcionando como um rótulo discreto acima do título principal.
- **Título:** Duas linhas — *"Veja quem já confirmou presença no"* em branco, e na sequência a frase **"Outlier XP 2025"** em destaque com o mesmo gradiente laranja-vermelho do texto anterior. Fonte grande (36px), negrita.

**Grid de cards dos palestrantes:** Em desktop os cards aparecem em duas colunas largas (cerca de 360px cada), com gap entre eles. Em mobile viram um carrossel de scroll horizontal. Cada card é:

- Uma fotografia do palestrante em alta qualidade, no estilo editorial/corporativo, quase quadrada ou ligeiramente retangular. As fotos têm tratamento de cor profissional — algumas são mais coloridas, outras com tons mais frios.
- No canto inferior esquerdo do card, sobre a foto, aparece o nome do palestrante em branco negrito (Tomato Grotesk, ~24px) e abaixo uma descrição curta em branco mais fino (~16px, cinza claro).
- Há um overlay gradiente suave do preto para o transparente saindo de baixo para cima, garantindo legibilidade do texto sobre a foto.
- Os cards têm `border-radius` pequeno (5px), bordas sutis e não têm background: a foto É o card.

Palestrantes visíveis em sequência: **Renato Moreira** (foto em palco com iluminação azul, gesticulando), **Thiago Finch** (foto séria, fundo escuro neutro), **Surpresa** (silhueta completamente preta com ponto de interrogação branco — card de mistério para palestrante não revelado), **Lúcio Artes** (terno cinza claro, fundo escuro), **Rafael Marques** (camiseta preta, iluminação vermelha dramática), **Gregory Baler** (terno azul, microfone na mão), **Joao Adolfo** (fundo com iluminação de palco), **Rodrigo Volponi** (paletó, postura séria).

Ao final da listagem de palestrantes aparece um **botão CTA central** laranja-vermelho grande: "Garantir meu ingresso".

---

## 05. Seção "O melhor caminho para você que..." (Features / Público-alvo)

Fundo preto, mas com uma imagem de textura/ambiente de evento atrás (muito sutil, quase imperceptível, em baixo contraste).

**Título central:** *"O Outlier Experience é o melhor caminho para você que..."* — as palavras **"Outlier Experience"** aparecem em gradiente laranja-vermelho. Fonte ~36px, bold.

**Grid de 4 cards em linha:** Cada card ocupa um quarto da largura da página. Os cards têm:
- **Fundo:** Muito escuro semitransparente (`rgba(255,255,255,0.05)`) — praticamente invisível sobre o preto, criando um glassmorphism extremamente sutil.
- **Borda:** 1px sólido em cinza escuro (`#424242`), que é a principal forma de separação visual entre os cards.
- **Arredondamento:** `border-radius: 15px`
- **Ícone:** No topo de cada card há um ícone circular com efeito de "orbe" — uma esfera com brilho dourado/laranja ao redor, contendo dentro um ícone de linha (SVG branco) representando o tema do card (QR/digital, banco de dados/vendas, grupo de pessoas/conexões, engrenagem/IA).
- **Texto:** Centralizado, branco, fonte body regular (~18px), descrevendo o perfil do público que se identifica. Sem título de card — apenas o parágrafo descritivo.

Os quatro textos são: *(1) iniciar no mercado digital com funis de vendas*, *(2) aumentar vendas com automação e dados*, *(3) formar conexões com grandes players*, *(4) manter-se à frente com IA e inovação*.

Abaixo dos 4 cards, outro **botão CTA central** "Garantir meu ingresso".

---

## 06. Seção Depoimentos

Fundo escuro com uma **imagem de background** de um ambiente de evento/show: luzes de palco laranja e dourado ao fundo com estruturas metálicas visíveis nas laterais — criando uma atmosfera quente e vibrante que contrasta dramaticamente com os cards à frente.

**Título centralizado em 3 linhas:** *"Conheça"* em branco, seguido de **"algumas das histórias de Outliers"** em gradiente laranja-vermelho, e *"que já passaram pelo nosso evento"* em branco. Fonte grande (~36px), negrita.

**4 cards de depoimento em linha:** Em desktop ficam lado a lado com pequeno gap. Cada card tem:
- **Background:** Escuro muito sólido (`#0D0D0D`), que se destaca bem sobre o fundo da seção.
- **Borda:** 1px cinza escuro (`#424242`), `border-radius: 12px`.
- **Parte superior:** Uma thumbnail de vídeo do YouTube (imagem de preview com o rosto da pessoa), com o logo "Ticto Legends Los Angeles" sobre ela. No centro da thumbnail há um botão de play triangular branco, indicando que é clicável para reproduzir o vídeo.
- **Parte inferior (abaixo da thumbnail):** Nome do depoente em fonte grande e bold (Tomato Grotesk), ex: "Matheus Borges". Abaixo em cinza claro o cargo/título, ex: "Mentor e Infoprodutor". Uma linha horizontal divisória fina e sutil. Abaixo da linha, a citação de destaque em aspas, em branco, fonte média: ex: *"Com a Ticto meus resultados cresceram exponencialmente"*.

Os quatro depoentes visíveis são: **Matheus Borges**, **Iuri Meira**, **Davy Barros** e **Bruno Aguiar**. Abaixo dos cards há mais um **botão CTA** laranja centralizado.

---

## 07. Seção "12 países"

Essa seção tem uma **mudança radical de visual**: o fundo passa a ser uma fotografia da **Terra vista do espaço**, com as nuvens e continentes visíveis na parte inferior da imagem, e o espaço escuro/estrelado no topo. É uma imagem épica que transmite escala e alcance global.

**Conteúdo centralizado:**
- Título em 3 linhas: *"Pessoas de mais de"*, *"12 países vieram na primeira"*, *"edição do Outlier XP"* — todo em branco, fonte grande (~36px), negrita.
- Logo abaixo do texto, uma fileira horizontal de **12 bandeiras** em formato de círculos. Cada bandeira é um SVG colorido em formato circular (como pins de aplicativo de mapa), representando os países: Emirados Árabes, EUA, Austrália, Uruguai, Peru, Brasil, Portugal, Paraguai, Argentina, Panamá, Espanha e Chile. As bandeiras estão todas no mesmo tamanho (~60px) e espaçadas uniformemente em uma única linha.

Na parte inferior da seção, ainda sobre a imagem da Terra, aparece um elemento vetorial decorativo translúcido que cria uma transição visual para a próxima seção.

---

## 08. Seção Ingressos (Pricing)

Fundo preto. O label de seção "INGRESSOS" aparece centralizado em letras pequenas uppercase. O título centralizado: *"Garanta o seu ingresso do Outlier Experience 2025"* em branco, bold, ~36px.

**3 cards de pricing lado a lado** em desktop (cada um ocupa ~1/3 da largura, com gap entre eles). Todos têm `border-radius: 16px` e fundo semitransparente muito escuro.

**Card 1 — BACKSTAGE (esquerda):**
O cabeçalho do card usa um gradiente de **cinza escuro para cinza médio** (`#161616 → #373737`), dando um visual elegante e neutro. Nele estão o nome "BACKSTAGE" em uppercase bold branco e o badge "LOTE 01" no canto direito (pequeno retângulo arredondado branco semitransparente). O corpo do card mostra uma **fotografia de bastidores**: dois jovens sorrindo com celulares, num ambiente de camarim de evento. Abaixo da foto, o texto de posicionamento descreve o acesso exclusivo aos camarins, seguido por uma lista de benefícios (cada item num "pill" escuro arredondado com ícone de check verde). No rodapé do card: o nome "INGRESSO BACKSTAGE" em uppercase, o preço **"R$ 20.000,00"** em fonte muito grande (~38px) e negrita, e a descrição de parcelamento em fonte menor. Por fim, o botão CTA laranja-vermelho grande.

**Card 2 — VIP (centro, em destaque):**
O cabeçalho usa o **gradiente laranja-vermelho** completo (`#FF7C12 → #FF052B`), tornando esse card o mais chamativo e destacado visualmente. O badge "LOTE 01" aparece sobre o gradiente em fundo semi-opaco. Abaixo do cabeçalho está uma **ilustração SVG de planta baixa do teatro** mostrando a disposição dos assentos, com a área VIP em laranja no centro e as laterais (camarote) em destaque. O texto de posicionamento e a lista de benefícios seguem o mesmo padrão do card anterior. O botão CTA laranja no rodapé.

**Card 3 — START (direita):**
O cabeçalho usa um **gradiente azul**: ciano-claro para azul-profundo (`#05B2FF → #1F1BFA`). O badge "LOTE 01" aparece sobre o azul. A ilustração da planta baixa do teatro é similar mas com a área START (plateia central) em azul. Benefícios mais básicos listados como pills. Botão CTA laranja-vermelho.

---

## 09. Seção Local — Teatro Bradesco

Essa seção tem um **fundo fotográfico do interior do Teatro Bradesco**: fileiras de poltronas vermelhas/escuras, o palco iluminado ao fundo, corrimões e estrutura arquitetônica do teatro clássico — tudo em tons âmbar, vermelho e ouro, criando uma atmosfera premium e cinematográfica.

A seção está dividida em duas colunas:

**Coluna esquerda** (card semi-opaco sobre a foto de fundo):
- O **logo do Teatro Bradesco** em branco: o símbolo da "T" estilizado seguido de "teatro bradesco" em caixa baixa.
- Acima do logo há uma ilustração/foto de um **ícone de localização 3D estilizado**: um pin de maps em formato metálico dourado/cobre com iluminação dramática, muito característico e estético.
- Texto descritivo: *"Agora, em 2025, vamos além."* e *"Serão 3 dias de uma experiência imersiva, cinematográfica e transformadora..."* com as palavras "experiência imersiva, cinematográfica e transformadora" em laranja bold.
- Um mini-mapa do Google Maps em uma caixa com bordas arredondadas, mostrando a localização do Teatro Bradesco na cidade.
- Linha de meta-informação com ícone de calendário laranja: "29 e 30/09 e 01/10 · Teatro Bradesco - SP"
- Botão "Garantir meu ingresso" laranja.

**Coluna direita** (grid 2x2 de cards de hotéis):
Título: *"Hotéis recomendados"* em branco bold.
Quatro cards menores semitransparentes com borda sutil, cada um mostrando o nome do hotel em laranja negrito (destaque), e abaixo "Endereço" com o texto do endereço completo e "Reservas" com o número de telefone. Os hotéis são: Holiday Inn Parque Anhembi, Rio Hotel by Bourbon São Paulo Barra Funda, Novotel São Paulo Center Norte e ibis Styles São Paulo Anhembi.

---

## 10. Seção Marcas / Patrocinadores

Fundo preto puro com uma divisória sutil no topo. Duas fileiras de logos separadas por linhas horizontais:

**Fileira 1 — Realização:** Texto "Realização:" à esquerda em branco, seguido do logo da **Ticto** — o "T" quadrado estilizado da marca com a palavra "ticto" em fonte moderna, tudo em branco.

**Fileira 2 — Apoio:** Texto "Apoio:" seguido dos logos das marcas parceiras em linha horizontal espaçada: **TMB** (logo em quadrado com borda laranja, contendo as iniciais em fonte geométrica, muito marcante), **Cademí** (logo com ícone de graduação), **John Esperandino Alfaiataria** (logotipo elegante estilo luxo), **1K** (logo "K" estilizado), e um quinto logo circular (ícone folha/livro).

Abaixo disso, uma outra fileira com logos de veículos de mídia: Rede TV, G1, IG, CBN, SBT — todos em branco monocromático.

O título centralizado acima de tudo: *"Grandes marcas estarão no"* em branco e **"Outlier Experience 2025"** em gradiente laranja-vermelho.

---

## 11. Seção "Mais do que um evento..." (About 2024)

Fundo preto puro. Layout em **duas colunas** lado a lado, sem separação explícita.

**Coluna esquerda — grade de fotos:**
Três fotografias de eventos reais organizadas em um layout irregular: uma grande foto no topo (largura total da coluna), mostrando pessoas no palco comemorando — uma cena emotiva com participantes de braços levantados, luzes coloridas, clima de encerramento. Abaixo, duas fotos menores lado a lado: uma mostra um palestrante elegante (terno preto e gravata borboleta, rosa vermelha na lapela, expressão séria e presente) — foto muito cinematográfica e de alta qualidade; a outra mostra uma participante com capuz verde, em pose intensa como de uma personagem de série.

**Coluna direita — texto:**
- Título H3 grande (~40px): *"Mais do que um evento tradicional, um show cinematográfico à parte!"* — todo em branco, bold, sem gradiente.
- Dois parágrafos descritivos em branco, fonte 18px: falam sobre a edição 2024, o workbook, a temática de cinema, o Teatro Anhembi, conforto com pipoca e energético. A palavra **"Ticto"** aparece em negrito diferenciado no meio do texto.

---

## 12. Seção Galeria de Fotos

Fundo preto puro. Label de seção "GALERIA DE FOTOS" em uppercase pequeno. Título centralizado em branco: *"Confira alguns dos momentos inesquecíveis da primeira edição"* — sem gradiente de texto, todo branco, ~36px bold.

**Grid fotográfico irregular** — 6 fotografias dispostas em um grid assimétrico:
- **Linha superior:** Três colunas — a primeira coluna à esquerda é menor (quadrada), a segunda também é menor (quadrada), e a terceira coluna da direita é muito larga (ocupa quase metade da largura) e mais alta (span de 2 linhas de altura), mostrando um palestrante próximo ao microfone, bem iluminado.
- **Linha inferior:** A imagem grande da direita continua (span 2 rows). À esquerda, uma imagem alta e estreita de um palestrante de smoking preto com rosa vermelha na lapela — close elegante no tórax e rosto. No meio, duas imagens menores: uma mostrando pessoas no palco (dançarinos/performers com roupas táticas), e outra mostrando mãos escrevendo num caderno de anotações com branding do evento.

As fotos têm bordas arredondadas sutis e gap uniforme entre elas.

---

## 13. Seção Contatos Oficiais

Fundo preto. Layout em **duas colunas**:

**Coluna esquerda — informações de contato:**
- Badge pill: "CONTATOS OFICIAIS" em uppercase, estilo pílula com borda e fundo semitransparente.
- Título grande ~40px bold branco: *"Confie apenas nesses números"* seguido de um **emoji/ícone de verificação azul** (badge de conta verificada — círculo azul com checkmark branco, igual ao do Twitter/Instagram) posicionado ao lado do título.
- Dois cards de contato (atendimento comercial e atendimento Ticto) em linha, cada um com background muito sutil e borda suave, mostrando o tipo de atendimento, descrição e o número de telefone em laranja bold.
- Abaixo dos cards, três linhas de contato de redes sociais, cada uma com ícone circular (Instagram ou WhatsApp com borda), label em branco e handle/link:
  - Instagram Ticto → @tictobrasil
  - Instagram Outlier → @outlierxp
  - Comunidade Outlier XP → link do WhatsApp

**Coluna direita — mockup:**
Um mockup de smartphone visto de frente (frame de iPhone moderno, borda arredondada) com a tela mostrando um app/tela de confirmação de segurança — um escudo laranja com checkmark e o logo do Outlier. Ao fundo do mockup há um elemento visual em laranja que vaza além da borda do celular, criando profundidade.

---

## 14. Seção Palestrantes 2024 (Carrossel)

Fundo completamente preto. Label de seção "PALESTRANTES" em uppercase pequeno. Título centralizado: *"Veja quem já passou pelo palco do Outlier Experience"* — todo branco, ~40px bold.

**Carrossel horizontal de cards de palestrantes:** Os cards se estendem além da largura visível da tela, indicando que é um carrossel com scroll horizontal. Cada card tem:
- Foto do palestrante em alta qualidade no topo (retangular, com leve `border-radius`), capturada em ação no palco — fotos mais dinâmicas do que as da seção 2025.
- Background escuro atrás da foto e do texto, com borda levemente visível.
- Nome bold branco abaixo da foto.
- Descrição curta em cinza claro.

São **17 palestrantes** nessa seção: Thiago Finch (terno azul, expressão intensa), Renato Moreira, Alan Nicolas, Henrique Marinho, Rafael Marques, Paulo Lacerda, Bruno Tassitani, Eduardo Heluany, Carolina Diniz, Isis Moreira, Valter Azevedo, Julia Doorman (cabelos longos, foto em painel de discussão), Elainne Ourives, Will Arnhold, Cláudio Camozzi (terno cinza, microfone vermelho), Marília Miranda (cabelos loiros, blazer branco), Renato Torres. Ao final do carrossel há um botão CTA laranja centralizado.

---

## 15. Seção FAQ (Perguntas Frequentes)

Essa é a **única seção com fundo branco** de toda a página. A mudança é abrupta e impactante — após dezenas de telas pretas, o branco cria um break visual poderoso.

**Layout em duas colunas:**

**Coluna esquerda:**
- Badge pill escuro: "FAQ" com fundo quase preto translúcido sobre branco, borda muito sutil.
- Título grande: *"Perguntas frequentes"* em preto/escuro, fonte Tomato Grotesk ~40px bold.
- Abaixo do título, bastante espaço e depois um **botão CTA laranja-vermelho** com gradiente, texto "Fale com a gente" e ícone do WhatsApp ao lado — estilo pílula, generoso em tamanho.

**Coluna direita — accordion:**
Uma lista vertical de **8 perguntas** em accordion. Cada item é separado por uma linha divisória horizontal fina (cor `rgba(0,0,0,0.1)`). Cada pergunta é um elemento clicável com o texto da pergunta em preto bold (~18px) e um ícone de chevron/seta para baixo no lado direito, indicando que expande ao clicar. As perguntas são:
1. Quando e onde será realizado o Outlier Experience 2025?
2. Como funciona a garantia do Outlier Experience 2025?
3. Quais as formas de pagamento disponíveis?
4. Quais os canais de comunicação e suporte do evento?
5. Quando receberei o ingresso e informações de credenciamento?
6. Posso realizar a troca de titularidade do ingresso?
7. Posso adquirir ingressos para o Outlier XP fora do site oficial?
8. Como receber acesso ao bônus da edição 2024?

Nenhuma pergunta está expandida por padrão.

---

## 16. Seção Grupo WhatsApp / CTA Final

Última seção antes do footer. O fundo é um **gradiente vertical** de preto puro no topo para um marrom-escuro quase preto (`#201206`) na base — sutil, quase imperceptível, mas que cria calor.

O conteúdo está completamente centralizado na tela:
- Badge pill centralizado: "GRUPO WHATSAPP" em uppercase, com borda e fundo semitransparente escuro.
- Título grande centralizado: *"Não perca nenhuma novidade"* em branco bold.
- Botão CTA grande centralizado: gradiente laranja-vermelho, pílula, texto "Entrar na comunidade" seguido do ícone do WhatsApp em branco.

A seção é minimalista e focada na única ação: entrar no grupo de WhatsApp.

---

## 17. Footer

Fundo completamente preto. Separado da seção anterior por uma linha laranja fina (1px) de borda no topo — a única linha laranja de separação visível no footer.

**Layout em 4 colunas** flexíveis no desktop, empilhadas no mobile:

**Coluna 1 — Logo e social:**
- Logo completo do Outlier Experience em branco (mesmo logo da navbar, mas versão maior).
- Dois ícones de redes sociais abaixo do logo: ícone do Instagram e ícone do WhatsApp, ambos em branco simples (sem círculo de fundo), pequenos e sutis.

**Coluna 2 — Fale com comercial:**
- Título "Fale com comercial" em branco bold.
- Texto descritivo: "Atendimento para novas compras e esclarecimento de dúvidas sobre o evento."
- Botão outline pílula com borda branca fina e texto "Comercial" + ícone WhatsApp dentro — fundo transparente.
- Label "WhatsApp" em cinza claro.
- Número de telefone em laranja bold: **+55 (19) 9 2005-0596**

**Coluna 3 — Fale com suporte:**
- Título "Fale com suporte" em branco bold.
- Texto descritivo: "Atendimento exclusivo para participantes que já adquiriram o ingresso."
- Label "E-mail" em cinza.
- Email em laranja bold e clicável: **suporte@outlierxp.com.br**
- Label "WhatsApp" em cinza.
- Número em laranja bold: **+55 (19) 9 9919-1510**

**Coluna 4 — Outros:**
- Título "Outros" em branco.
- 4 links em texto branco com seta "→" à direita de cada um:
  - Acesse a área de membros 2024
  - Traga sua marca para o Outlier XP
  - Inscreva-se para cobertura de imprensa
  - Conheça a Ticto Brasil

**Rodapé inferior** (abaixo das 4 colunas, separado por linha horizontal):
- Texto legal à esquerda em cinza muito claro: *"© 2025 - Ticto Tecnologia - Todos os direitos reservados. CNPJ sob n° 28.618.386/0001-19."*
- Link à direita: "Termos de Uso e Política de Privacidade" em cinza, sublinhado ao hover.

---

> **Resumo visual geral da página:** A landing page tem uma identidade visual consistentemente **dark, premium e cinematográfica** do início até o penúltimo bloco — tudo sobre fundo preto, com fotografia de alta qualidade, iluminação dramática e um sistema de cor baseado em laranja/vermelho vibrante como único acento. A única quebra intencional é o branco do FAQ, que cria contraste psicológico. O ritmo de rolagem alterna entre seções de texto centralizado impactante e seções com conteúdo rico (cards, fotos, grids), mantendo o usuário engajado ao longo de toda a jornada de scroll.