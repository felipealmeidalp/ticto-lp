# CLAUDE.md — Desafio Técnico Ticto (Gerente de Automações)

Contexto completo do desafio para execução assistida. Este arquivo é o "mapa" do
projeto: ler antes de qualquer trabalho para entender objetivo, stack, entregáveis,
referências de design e o estado atual de execução.

---

## 0. Documentos de referência (LER SEMPRE)

Tudo que descreve o desafio e o layout está dentro de `docs/`:

| Arquivo | O que é | Quando usar |
|---|---|---|
| `docs/Desafio Prático Ticto.md` | Enunciado oficial do desafio (fonte da verdade dos requisitos) | Sempre que houver dúvida sobre o que entregar |
| `docs/lp1-doc.md` | **Documentação detalhada de engenharia reversa da LP** (design system completo, tipografia, cores, todas as seções, mapeamento de ~83 imagens, classes Tailwind equivalentes) | Referência principal para construir a LP pixel perfect |
| `docs/lp1-screenshots/` | **16 screenshots** (`1.png` a `16.png`), uma por seção/trecho da LP | Conferência visual lado a lado durante a implementação |

> **Importante:** não temos acesso direto ao Figma, MAS a LP real foi escaneada e
> documentada com altíssima fidelidade em `docs/lp1-doc.md` + screenshots. **Essa
> dupla (doc + screenshots) é a fonte de verdade visual.** A LP de referência é a
> **Outlier Experience 2025** (original em `lp3.outlierxp.com.br`).

> **⚠️ Hierarquia das fontes:** o **documento detalhado (`docs/lp1-doc.md`) é a fonte
> primária da verdade** — sempre seguir os tamanhos, espaçamentos e specs descritos
> nele. As **screenshots são referência visual secundária** (menos confiáveis para
> medidas). Além disso, **algumas screenshots estão "esticadas"/distorcidas** porque
> foram tiradas com uma ferramenta de print com rolagem (scroll capture). Quando for
> o caso, **ignorar o header no topo da imagem com o nome da ferramenta** e **nunca
> tirar medidas das screenshots** — seguir sempre o tamanho apontado na doc detalhada.

---

## 1. Visão geral

- **Empresa:** Ticto
- **Vaga:** Gerente de Automações
- **Tarefa:** Desenvolver a **landing page de captura** do evento **Outlier Experience**
  (principal evento presencial de marketing digital da Ticto, realizado em 2025),
  seguindo o layout com fidelidade **pixel perfect**.
- **Prazo:** 72h a partir do recebimento do documento. Se precisar de mais tempo,
  comunicar **antes** do vencimento.
- **Entrega:** Link do deploy + repositório GitHub público.
- **Natureza do teste:** Simula demanda real de produção. Avalia autonomia,
  fidelidade visual e integração técnica (Figma/Layout → Front → Form → CRM → Tracking).

---

## 2. Entregáveis (o que precisa ser feito)

### 2.1. Landing Page — React / Next.js
- Reproduzir **exatamente** o layout (espaçamentos, tipografia, cores, hierarquia
  visual e responsividade), conforme `docs/lp1-doc.md` + `docs/lp1-screenshots/`.
- **Stack obrigatória:** React com Next.js (App Router **ou** Pages Router — escolha livre).
- Deploy em plataforma gratuita (Vercel, Netlify ou equivalente).
- Código em repositório **público** no GitHub.

### 2.2. Formulário — YayForms
- Criar o formulário de captura no **YayForms** (https://yayforms.com).
- Não precisa seguir o visual do layout — pode usar o estilo padrão do YayForms.
- Deve ser **funcional**: coletar no mínimo **nome, e-mail e telefone**.
- Deve estar **embeddado** na landing page (inline, pop-up ou slider — escolha livre).

### 2.3. Integração com CRM — Datacrazy
- O formulário do YayForms deve estar integrado ao **CRM Datacrazy** (https://datacrazy.io).
- Ao submeter, o lead deve ser criado **automaticamente** no Datacrazy com os campos
  mapeados corretamente.

### 2.4. Rastreamento de parâmetros — UTM, SCK, SRC
- A página deve **capturar da URL** e **repassar ao formulário** os parâmetros:
  - `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`
  - `sck`
  - `src`
- Transmitir ao YayForms via atributo **`data-yf-transitive-search-params`** ou
  campos hidden equivalentes.
- Os parâmetros devem **chegar ao Datacrazy** junto com os dados do lead.

---

## 3. Critérios de avaliação (pesos)

| Critério | Peso | O que observam |
|---|---|---|
| Fidelidade ao layout | 5% | Pixel perfect: espaçamentos, tipografia, cores, responsividade. |
| Qualidade do código | 10% | Organização de componentes, boas práticas React/Next.js, semântica HTML, CSS limpo. |
| **Formulário funcional** | **25%** | YayForms embeddado, coletando dados e funcionando no fluxo. |
| **Integração CRM** | **25%** | Lead chega ao Datacrazy com campos mapeados após submit. |
| **Rastreamento UTM/SCK/SRC** | **25%** | Parâmetros da URL capturados e repassados junto com o lead. |
| Deploy e entrega | 10% | Página online acessível, repositório organizado com README. |

> **Leitura estratégica:** o peso visual é baixo (5%). **75% da nota** está na
> integração técnica (formulário + CRM + tracking). Pixel perfect importa para
> profissionalismo, mas o ouro está em garantir que o lead **e os parâmetros**
> cheguem corretamente no Datacrazy.

---

## 4. Diretrizes de código e organização (OBRIGATÓRIO)

### 4.1. Componentização — tudo componentizado e bem dividido
- **Tudo deve ser componentizado.** Nada de página monolítica. Cada seção da LP é
  um componente próprio, e cada elemento reutilizável (botões, badges, cards, etc.)
  é um componente isolado.
- A estrutura de componentes deve ser **extremamente organizada e bem dividida**,
  com responsabilidade clara por componente.
- **Organização por escopo (multi-LP):** o que é reutilizável por qualquer LP fica
  em `components/ui` + `components/forms`; tudo que é específico de uma LP (seções +
  UI de marca) fica namespaced em `components/lpN/`, e os dados em `config/lpN/`.
  Boundary: `components/ui` **nunca** lê `config/lpN` nem carrega dado de marca —
  só primitivos genéricos. Ver `src/components/README.md`.
- Estrutura de pastas:
  ```
  src/
    proxy.ts                  # redireciona "/" → "/lp1" (Next 16: antigo middleware.ts)
    app/                      # rotas (App Router)
      layout.tsx             # layout global (fontes, metadata + GTM + PageViewTracker) — vale p/ TODAS as LPs
      api/
        meta/route.ts        # POST /api/meta — ponte client→Meta CAPI (server-side; usa src/tracking/meta.ts)
      lp1/
        page.tsx             # LP1 (Outlier Experience) — monta as seções via @/components/lp1
      # lp2/ (futuro)        # próxima landing page
    components/
      ui/                     # COMPARTILHADO — primitivos genéricos (sem dado de marca)
        Button.tsx  Badge.tsx  SectionLabel.tsx  GradientText.tsx
        Container.tsx  Section.tsx  Card.tsx  Divider.tsx  WhatsappIcon.tsx
        index.ts              # barrel de exports
      forms/                  # COMPARTILHADO — embed YayForms + repasse de UTMs
      tracking/               # COMPARTILHADO — analytics client-side (vale p/ todas as LPs via layout)
        GoogleTagManager.tsx  # snippet GTM: <GoogleTagManagerScript> (head) + <GoogleTagManagerNoScript> (body)
        PageViewTracker.tsx   # client: dispara trackEvent("pageView") no load e a cada navegação de rota
      lp1/                    # tudo da LP1
        sections/             # uma pasta/arquivo por seção (Navbar, Hero, ... Footer)
        ui/                   # UI de marca da LP1 (lê config/lp1): CTAButton, WhatsappFloat
        index.ts              # barrel: re-exporta sections + ui
      lp2/                    # espelho pronto p/ a próxima LP (sections/, ui/)
    tracking/                 # LÓGICA de tracking (não-componente)
      trackEvent.ts           # [client] gera event_id (dedupe Meta), push no dataLayer + evento custom p/ GTM acionar
      trackMetaEvent.ts       # [client] orquestra: gera id → POST /api/meta → push do user_data hasheado no dataLayer
      metaCookies.ts          # [client] lê os cookies _fbp/_fbc do Meta Pixel (undefined se ainda não setados)
      normalize.ts            # [puro] normalização Advanced Matching (país/estado/cidade/email/nome/telefone + split nome)
      advancedMatching.ts     # [server] SHA-256/hex + buildUserData (normaliza + hasheia → user_data)
      meta.ts                 # [server] envia evento p/ Meta Conversions API (import "server-only"; token secreto)
      mock.ts                 # geo hardcoded p/ DEV LOCAL (fallback dos headers x-vercel-ip-*; só fora de prod)
    lib/
      tracking.ts             # captura/persistência de UTM/SCK/SRC (Fase 2 — a fazer)
      utils.ts                # helper cn()
    config/
      lp1/                    # dados estáticos da LP1 (event, speakers, pricing, faq...)
      lp2/                    # dados da próxima LP
    app/globals.css           # Tailwind v4 @theme (tokens) — estilo global
  public/
    images/                   # assets exportados (espelham os caminhos do doc)
  ```
- Dados repetitivos (lista de palestrantes, ingressos, FAQ, países) devem sair de
  arquivos de dados/config, não hardcoded no JSX, para manter os componentes limpos.

### 4.3. Roteamento multi-LP
- O projeto hospeda **múltiplas landing pages**: cada uma em sua rota (`/lp1`,
  depois `/lp2`, ...). Cada LP é uma pasta em `src/app/<lpN>/`.
- A **raiz `/` redireciona automaticamente para a LP atual** (`/lp1`) via
  `src/proxy.ts` (no Next.js 16 o `middleware.ts` foi renomeado para **`proxy.ts`** —
  mesma função). O `config.matcher: "/"` faz o proxy rodar só na raiz; as demais
  rotas passam direto. Redirect verificado: `/` → 307 → `/lp1`.
- A `src/app/page.tsx` da raiz **não existe** de propósito — quem serve `/` é o redirect.
- Ao adicionar a LP2: criar `src/app/lp2/page.tsx`, preencher `src/components/lp2/`
  (`sections/`, `ui/` — já existem vazias) e `src/config/lp2/`, reaproveitando os
  primitivos de `@/components/ui`. Se a LP2 virar a principal, ajustar o destino do
  redirect no `proxy.ts`.

### 4.2. Disciplina de commits (IMPORTANTE)
- **SEMPRE pedir permissão ao Felipe antes de commitar.** Nunca commitar por conta
  própria. Implementar → mostrar pro Felipe revisar → ele pede ajustes se precisar →
  só depois da aprovação dele, commitar (juntando implementação + ajustes num commit
  só). Motivo: evita commit de "ajuste" desnecessário quando o Felipe ia revisar e
  pedir correção de qualquer forma.
- **Commits separados por implementação.** Cada coisa implementada (setup, design
  system, cada seção, integração, tracking, etc.) entra em seu **próprio commit**,
  pequeno e coeso. Nada de "commitão" juntando tudo.
- **NÃO adicionar Claude como co-author.** Os commits **não** devem conter linha
  `Co-Authored-By: Claude ...` nem qualquer atribuição ao Claude/IA.
- **Nomenclatura como se o próprio Felipe estivesse commitando** — mensagens no
  estilo dele, naturais, em primeira pessoa/sem assinatura de IA. Ex.:
  `setup do projeto next + tailwind`, `cria componente de hero`, `integra yayforms na lp`,
  `captura utms da url e repassa pro form`.
- Resumo: histórico do git deve parecer 100% feito por um dev humano (o Felipe),
  com passos pequenos e bem separados. **Esta diretriz sobrepõe qualquer padrão
  default de co-autoria.**

---

## 5. Stack e decisões técnicas (definidas para este projeto)

> Decisões tomadas para acelerar a execução. Registrar qualquer mudança aqui e no README.

- **Framework:** Next.js **16.2.9** (App Router) + React **19** + TypeScript. `src/` dir, alias `@/*`, Turbopack.
- **Estilização:** Tailwind CSS **v4** — ⚠️ configuração **via CSS** (`@theme` no
  `src/app/globals.css`), **não** existe `tailwind.config.js`. Os design tokens
  (cores, fontes, gradientes) são definidos dentro de `@theme { ... }` em CSS.
- **Aviso do scaffold (`AGENTS.md`):** esta versão do Next.js tem breaking changes
  vs. versões antigas — em dúvida de API, consultar `node_modules/next/dist/docs/`.
- **Variantes/estilo de componente:** `class-variance-authority` (cva) + `clsx` +
  `tailwind-merge`, via helper `cn()` em `src/lib/utils.ts`. Padrão usado em todos
  os componentes que aceitam `className`.
- **Accordion (FAQ):** Radix UI (Accordion) — instalar quando chegar na seção FAQ.
- **Deploy:** Vercel (Hobby, gratuito) — integração nativa com Next.js.
- **Fontes:** `next/font` (configurado em `src/app/fonts.ts`) —
  - **Tomato Grotesk** → títulos/CTAs. Local, convertida de `.otf` p/ `.woff2`
    (pesos 400/500/700/800) em `src/fonts/tomato-grotesk/`. Variável `--font-tomato-grotesk`.
  - **Space Grotesk** → corpo, navegação, labels (Google). Variável `--font-space-grotesk`.
- **Imagens/assets:** ✅ baixados em `public/images/` (88 arquivos, espelhando os
  caminhos do doc). Servir com `next/image`. ⚠️ As bandeiras em `countrys/` têm
  **espaço no nome** (`BR - Brazil.svg`) — renomear p/ algo limpo (`br.svg`) ao
  construir a seção de países.

### Estratégia de captura e repasse de UTMs (em `lib/tracking.ts`)
1. Ler `window.location.search` no client (`useSearchParams` ou leitura direta em `useEffect`).
2. Persistir os params (state + `sessionStorage`/cookie para sobreviver à navegação).
3. Injetar no embed do YayForms via `data-yf-transitive-search-params` (preferido)
   **ou** campos hidden.
4. Validar que YayForms repassa esses campos ao Datacrazy.

---

## 6. Resumo do Design System (fonte completa em `docs/lp1-doc.md`)

> Tema **dark** dominante, com acentos laranja→vermelho. Única seção branca: FAQ.

### Cores-chave
- **Primárias / gradiente CTA:** `#FF7C12` (laranja) → `#FF052B` (vermelho) — `linear-gradient(90deg, ...)`.
- **Backgrounds:** base `#000000`; cards `#0D0D0D` e `rgba(250,250,250,0.05)`; FAQ `#FFFFFF`;
  footer/CTA `linear-gradient(to bottom, #000000, #201206)`.
- **Texto:** principal `#FFFFFF`; secundário `#F7F7F7`; muted `#B5B5B5`; sobre branco `#131212`; accent `#FF7C12`.
- **Bordas:** `#424242` (cards dark); `rgba(255,255,255,0.1)` (sutil).
- **Suporte:** WhatsApp `#00BB2D`; gradiente card Start `#05B2FF → #1F1BFA`;
  card Backstage `linear-gradient(to bottom right, #161616, #373737)`.
- **Texto em gradiente:** técnica `bg-gradient-orange-red bg-clip-text text-transparent`.

### Tipografia (escala resumida)
- H2 hero: Tomato 30px/700 · H2 seções: Tomato 36px/700 · H3 destaque: Tomato 40px/700 ·
  H3 cards: Tomato 24px/700 · H4 preço: Tomato 38px/700.
- Body: Space 18px/400 · small/meta: Space 16px/400 `#B5B5B5` · label seção: Space 13px/700 uppercase ·
  nav: Space 18px/500 · CTA: Tomato 18–24px/700.

### Layout / grid
- Container `max-width: 1380px`, padding lateral `96px` desktop (`px-6` mobile).
- Breakpoints Tailwind padrão: base (mobile-first) · `md:` 768px (ativa desktop) · `lg:` 1024px.
- Grids comuns: speakers/features/depoimentos `grid-cols-4 gap-5`; pricing `grid-cols-3 gap-8`;
  footer `grid-cols-4 gap-16`; mobile vira scroll horizontal em vários blocos.
- Espaçamento de seção típico: `py-10 md:py-[92px]`.

### Botões
- **CTA principal:** gradiente laranja-vermelho, `rounded-full`, Tomato 24px/700, branco.
- **Outline (nav):** transparente, borda `1px #FF7D12`, `rounded-full`, branco.
- **Secundário (FAQ):** mesmo gradiente, menor.
- **WhatsApp flutuante:** `fixed bottom-4 right-4 z-50`, `#00BB2D`, pill.

### Seções da LP (ordem, ver screenshots 1–16)
Navbar (absolute, transparente) → Hero → "O que te trouxe até aqui..." → Palestrantes 2025 →
Features/Público-alvo → Depoimentos → 12 Países → Ingressos (Start/VIP/Backstage) → Local
(Teatro Bradesco + hotéis) → Marcas/Patrocinadores → "Mais do que um evento..." (About 2024) →
Galeria de Fotos → Contatos Oficiais → Palestrantes 2024 (carrossel) → FAQ (fundo branco,
accordion Radix) → WhatsApp CTA → Footer. + Botão WhatsApp flutuante fixo.

> Caminhos exatos de **todas as imagens** (~83) estão mapeados na seção 7 de `docs/lp1-doc.md`.

---

## 7. Ferramentas e contas

| Ferramenta | URL | Plano | Status |
|---|---|---|---|
| Layout (doc + screenshots) | `docs/lp1-doc.md`, `docs/lp1-screenshots/` | — | ✅ disponível |
| YayForms | https://yayforms.com | Free | ☐ criar conta |
| Datacrazy | https://crm2.datacrazy.io/register | Free / Trial | ☐ criar conta |
| Vercel | https://vercel.com | Hobby | ☐ criar/conectar |
| Figma MCP (comunidade) — Framelink `figma-developer-mcp` | `GLips/Figma-Context-MCP` | Free (precisa token Figma) | ☐ p/ a LP2 — ver §14 |

- **E-mail das contas:** usar **e-mail pessoal** (contas exclusivas do teste).
  Não pedir acesso a nenhuma conta da Ticto.

---

## 8. Regras do desafio (restrições)

- ❌ **Não** pedir acesso a contas da Ticto — criar as próprias.
- ❌ **Não** usar builders (Webflow, WordPress, Elementor ou similares). Código
  escrito manualmente ou com IA.
- ✅ Pode usar qualquer lib de UI/CSS, desde que o resultado respeite o layout.
- ✅ Dúvidas de layout: tomar a decisão mais coerente com o design e **registrar no README**.

---

## 9. Formato de entrega (checklist final)

1. ☐ **URL da página publicada** (ex: `https://seu-projeto.vercel.app`)
2. ☐ **URL do repositório GitHub** (público)
3. ☐ **URL de teste com parâmetros**, ex:
   `https://seu-projeto.vercel.app?utm_source=teste&utm_medium=email&utm_campaign=avaliacao&utm_content=banner&utm_term=evento&sck=123&src=linkedin`
4. ☐ **Print ou vídeo curto (máx. 2 min)** mostrando:
   - O lead criado no Datacrazy após submissão.
   - Os parâmetros UTM/SCK/SRC chegando junto com o lead.
5. ☐ **README no repositório** contendo:
   - Instruções para rodar localmente.
   - Decisões técnicas (stack, bibliotecas, motivos).
   - Dificuldades encontradas e como foram resolvidas.

---

## 10. Roteiro de execução (passo a passo)

### Fase 0 — Setup e fundação
- [x] Criar contas: YayForms, Datacrazy, Vercel.
- [x] Inicializar Next.js + TypeScript + Tailwind.
- [ ] Configurar repositório GitHub público.
- [x] Configurar fontes (Tomato Grotesk + Space Grotesk) e tokens no `@theme`.
- [x] Montar primitivos `ui/` (Button, Badge, SectionLabel, GradientText, Container, Section, Card) + helper `cn()`.
- [x] Estrutura de pastas pronta: `components/{ui,sections,forms}`, `lib/`, `config/`.

### Fase 1 — Layout (componentizar seção a seção) ✅ CONCLUÍDA (LP1 + LP2)
- [x] Baixar assets para `public/images/` conforme mapeamento do doc (88 arquivos).
- [x] Implementar cada seção como componente isolado, **um commit por seção**,
      conferindo com o screenshot correspondente (1–16) e o `docs/lp1-doc.md`.
- [x] Garantir responsividade (mobile-first → `md:`/`lg:`).
- [x] **LP2** construída do Figma (node 8304-51) — Header, Hero, FormCard, Footer,
      responsiva (desktop + mobile). Assets em `public/images/lp2/`.

### Fase 2 — Formulário, integração e tracking
- [x] Montar formulário no YayForms (nome, e-mail, telefone).
- [x] **Embeddar o YayForms nas DUAS LPs + repasse de UTM/SCK/SRC** — feito via
      `data-yf-transitive-search-params` (lê os params da URL e os repassa ao form/CRM):
      - **LP1:** overlay full-page (`YayFormsModal`, widget `wBMNjOb`) aberto pelos
        botões de compra dos cards de ingresso — `config/lp1/forms.ts`.
      - **LP2:** embed **inline** (`YayFormsInline`, widget `RDNrm1B`) no lugar do
        card de cadastro (`FormCard`) — `config/lp2/forms.ts`. O mock visual saiu.
- [x] **Webhook YayForms POR LP** (`/api/webhooks/yayforms/[lp]`) + verificação da
      assinatura HMAC (`lib/yayforms.ts`).
- [x] **Lead scoring da LP1** (`src/lib/leadScore/` + `config/lp1/leadScore.ts`) e
      **integração com o Datacrazy** (`src/lib/datacrazy/`: auth Firebase + client +
      `syncLp1Lead`): no submit, cria/atualiza contato → cria negócio no stage da faixa →
      preenche os campos adicionais (UTM/SCK/SRC + geo + respostas + ingresso). **Ver §16.**
- [x] **Integração da LP2 com o Datacrazy** (`src/lib/leadLp2/` + `config/lp2/datacrazy.ts` +
      `syncLp2Lead`): espelha a LP1, mas **sem scoring** — qualificação **binária** pela
      pergunta "Já vende online?" (Sim → qualificado; Ainda Não → desqualificado), em
      **pipeline próprio**, com os campos "Já vende online?" e "CPF/CNPJ". **Ver §16.6/§16.7.**
- [x] **Validado com submit de teste real** (LP2): lead/negócio + params chegando no CRM
      no stage certo. No teste pegamos o **gotcha do `findByTitle`** (campos de título do
      form sem resposta sequestravam o match) — corrigido (§16.7).

> **Sobre `lib/tracking.ts`:** o repasse de UTM/SCK/SRC ao form foi resolvido pelo
> atributo nativo `data-yf-transitive-search-params` do YayForms (o embed lê a URL
> sozinho), então **não foi preciso** persistir os params em JS. O `lib/tracking.ts`
> só seria necessário se quiséssemos os params também nos eventos da Meta (Fase 3).

### Fase 3 — Tracking & Analytics (GTM + Meta server-side) — NOVA TAREFA
> Trackeamento das **duas LPs** (LP1 e LP2). Tag manager centralizando os eventos +
> rastreamento avançado da Meta com **correspondência de dados** (nome, e-mail,
> telefone) por **server-side** (Conversions API), não só pixel no browser.
- [x] Instalar o **Google Tag Manager (GTM)** nas duas LPs (container único; injetado
      via `next/script` no `layout.tsx` global, com `dataLayer` inicializado). → ID em
      `NEXT_PUBLIC_GTM_ID` (`.env.example`); componente `components/tracking/GoogleTagManager`.
- [x] Helper **`trackEvent(eventName, params?)`** (`src/tracking/trackEvent.ts`): gera
      `event_id` (`crypto.randomUUID`), faz push no `dataLayer` e dispara um **evento
      custom** (nome = acionador no GTM). Retorna o `event_id` p/ a dedupe na CAPI.
- [x] **`PageView` global**: `components/tracking/PageViewTracker` (client) chama
      `trackMetaEvent("PageView")` no load e a cada navegação de rota — vale p/ todas as LPs.
- [x] Configurar o **Meta Pixel** (browser) pelo GTM: tag do Pixel já criada no container,
      acionando `PageView` e lendo `event_id`/`user_data` do dataLayer (dedupe com a CAPI).
      → Falta só o **evento de conversão `Lead`** no submit do form (chega na Fase 2 com o YayForms).
- [x] **Conversions API (CAPI) server-side** da Meta via **Route Handler do Next**
      (`/api/meta` → `meta.ts`), com dedupe por **`event_id`** + `_fbp`/`_fbc` + IP/UA.
- [x] **Advanced Matching** (`normalize.ts` + `advancedMatching.ts`): normaliza e hasheia
      em **SHA-256/hex** país/estado/cidade (geo via headers da Vercel / `MOCK_GEO`) e —
      pronto pro Lead — e-mail/nome/sobrenome/telefone. Os hashes vão pra Meta **e** pro
      dataLayer (devolvidos pela rota). **Falta:** chamar `trackMetaEvent("Lead", ...)` no
      submit do form (Fase 2, com o YayForms).
- [ ] Repassar os **UTM/SCK/SRC** (lib/tracking.ts) também para os eventos (browser e
      server), pra atribuição bater na Meta.
- [ ] Validar com o **Test Events / Events Manager** da Meta (qualidade da
      correspondência) e o **GTM Preview**. Documentar IDs/setup no README.

### Fase 4 — Deploy e entrega
- [ ] Deploy na Vercel.
- [ ] Escrever README completo.
- [ ] Gravar print/vídeo demonstrando lead + params no Datacrazy.
- [ ] Conferir checklist da seção 9.

---

## 11. Estado atual

- **Branch:** `main`
- **Referência visual:** ✅ disponível (`docs/lp1-doc.md` + 16 screenshots). Não
  dependemos mais do acesso ao Figma para construir a LP.
- **Fundação pronta:** Next scaffoldado; design system (fontes + tokens); 88
  assets em `public/images/`; primitivos `ui/` (Button, Badge, SectionLabel,
  GradientText, Container, Section, Card, **Divider**) + helper `cn()`;
  **roteamento multi-LP**: LP1 em `src/app/lp1/`, `/` → `/lp1` via `src/proxy.ts`.
- **Seções já implementadas em `lp1/page.tsx`** (commitadas, 1 por seção):
  1. **Navbar** (`sections/Navbar`) + **Hero** (`sections/Hero`) — screenshots 1.
  2. **"O que te trouxe até aqui..."** (`sections/WhatTroubleYou`) — **vídeo real**
     (iframe YouTube `fxBRZhmw_6o`, autoplay/mudo/sem controles, overlay de play +
     barras letterbox `out25_play.svg`).
  3. **Palestrantes 2025** (`sections/Speakers2025` + `config/speakers.ts`).
  4. **Público-alvo** (`sections/Features` + `config/features.ts`) e
  5. **Depoimentos** (`sections/Testimonials` + `config/testimonials.ts`) — junto com
     Palestrantes 2025, **compartilham UM wrapper com `background-image` CSS** na
     `page.tsx` (`out25-bg-public_small.avif`, `bg-bottom`/`100% auto`/`no-repeat`,
     ancorado na BASE) — **NÃO** `next/image fill`. Depoimentos tem **modal de vídeo
     do YouTube** (client) com 4 IDs reais.
  6. **12 Países** (`sections/Countries` + `config/countries.ts`) — bg da Terra,
     12 bandeiras circulares (flags renomeadas p/ `br.svg` etc.) + **vetor "2"**
     translúcido que **cruza a divisa** p/ a próxima seção + degradê base→preto.
  7. **Ingressos** (`sections/Pricing` + `config/pricing.ts`) — 3 cards
     (Backstage/VIP/Start). **Só Backstage tem preço**; alturas saem naturais do
     conteúdo. Fundo transparente + `z-10` p/ o vetor "2" transparecer.
  8. **Local** (`sections/Location` + `config/hotels.ts`) — card de vidro (Teatro
     Bradesco) + grid 2×2 de hotéis, bg do teatro + glow vermelho.
- **Todas as seções da LP1 já estão implementadas** (Brands, About2024, Gallery,
  Contacts, Speakers2024, FAQ, WhatsappCTA, Footer também existem em `page.tsx`).
- **LP2 (`src/app/lp2/page.tsx`) — ✅ CONCLUÍDA (desktop + mobile).** Página de
  **cadastro Ticto** (campanha *Ebulição* por Rafa Prado / sorteio de **iPhone 16
  Pro**), construída a partir do **Figma "LPs 2025" (node 8304-51)** via Framelink
  MCP (§14). Layout: coluna esquerda escura com a oferta + **card branco de cadastro**
  à direita, sobre fundo escuro com **glows teal** (radial-gradients em `%`, escalam
  com a viewport). Seções/componentes em `src/components/lp2/sections/`
  (`Header`, `Hero`, `FormCard`, `Footer`); dados em `src/config/lp2/`
  (`content.ts`, `footer.ts`); assets em `public/images/lp2/`. O `FormCard` é o
  **mock visual** do Figma — a captura real entra na Fase 2 (YayForms embeddado).
- **✅✅ PARTE VISUAL 100% FINALIZADA (LP1 + LP2, DESKTOP + MOBILE).** A revisão
  pixel-perfect da LP1 foi concluída e aprovada pelo Felipe nas DUAS plataformas —
  todas as seções no desktop E no mobile. Principais ajustes de mobile da LP1 já
  feitos: **menu hambúrguer** (drawer Radix), **CTA mobile** da seção do vídeo +
  **play-on-click** do vídeo, **centralização dos CTAs** no mobile (`text-center`
  na base do `CTAButton`), **Features e Depoimentos viram carrossel** horizontal com
  snap no mobile (grid intacto no desktop), **bg mobile** da seção de Países, e
  correção de **overflow horizontal** (glow da seção Local). A **LP2** já nasceu
  responsiva (desktop + mobile). **Não há mais trabalho visual pendente** — qualquer
  mexida em layout daqui pra frente é só se o Felipe pedir um ajuste pontual.
- **Tracking client-side + CAPI server-side + Advanced Matching já prontos (FASE 3 em
  andamento):** GTM nas duas LPs (layout global, ID em `NEXT_PUBLIC_GTM_ID`), orquestrador
  `trackMetaEvent` (`src/tracking/`), **`PageView` global** (`PageViewTracker`) saindo no
  browser E na **Meta CAPI** (`/api/meta`) com dedupe por `event_id` + `_fbp`/`_fbc` +
  IP/UA + **geo normalizada/hasheada em SHA-256** (`normalize.ts`/`advancedMatching.ts`;
  geo via headers da Vercel ou `MOCK_GEO` local). O `user_data` hasheado também vai pro
  dataLayer. Pronto pra receber o **Lead** (nome/e-mail/telefone). Arquitetura no **§15**.
  A **tag do Meta Pixel no GTM já está configurada** (PageView browser + dedupe). Falta só
  chamar `trackMetaEvent("Lead", ...)` no submit do form + a tag de conversão `Lead` no GTM
  (Fase 2, com o YayForms).
- **✅ Formulários das DUAS LPs implementados + repasse de UTM/SCK/SRC.** O YayForms
  já está embeddado e funcional nas duas páginas, com os params da URL repassados via
  `data-yf-transitive-search-params`:
  - **LP1** → overlay full-page (`YayFormsModal`, widget `wBMNjOb`) pelos botões dos
    cards de ingresso.
  - **LP2** → embed **inline** (`YayFormsInline`, widget `RDNrm1B`) no lugar do
    `FormCard` (o mock visual saiu). Componente irmão do modal, em `components/forms/`.
- **✅ Integração CRM (Datacrazy) concluída e VALIDADA nas DUAS LPs (FASE 2 fechada):**
  no submit, o webhook do YayForms cria/atualiza o contato + negócio no stage da
  qualificação e preenche os campos adicionais (UTM/SCK/SRC + geo + respostas) no CRM.
  - **LP1** → lead scoring 0–100 → faixa → stage (`src/lib/leadScore/` + `syncLp1Lead`).
  - **LP2** → qualificação binária "Já vende online?" → stage no pipeline próprio
    (`src/lib/leadLp2/` + `syncLp2Lead`), com os campos "Já vende online?" e "CPF/CNPJ".
  Arquitetura/IDs/mapeamento no **§16**. Cobertura **vitest** (48 testes).
- **➡️ Próximo = FASE 4 (deploy Vercel + README + vídeo) e o resto da FASE 3:** falta
  só chamar `trackMetaEvent("Lead", ...)` no submit + a tag de conversão `Lead` no GTM
  (ver §15) e repassar os UTM/SCK/SRC aos eventos da Meta.

### Convenções firmadas (REUSAR nas próximas seções)
- **Botões CTA (3 tipos, NÃO confundir):**
  - **`ui/CTAButton`** = CTA "Garantir meu ingresso" do CORPO das seções (Hero,
    Palestrantes, Público, Depoimentos...): gradiente + borda `#FF7D12` + shadow,
    **150ms**, **seta ↗ que surge no hover** (`arrow` true por padrão), 360px. É o
    padrão — **reusar, não inlinar**. `arrow={false}` p/ casos sem seta.
  - **Navbar**: CTA próprio inline (242px fixo, **SEM seta** — o único grande assim).
  - **`BuyButton`** (dentro do `Pricing`): botão de compra do card — gradiente **SEM
    borda**, `rounded-[82.67px]`, **seta ↗ SEMPRE visível**, `transition-colors` 150ms,
    `md:leading-7` (altura 60px), hover `bg-white`/`text-neutral-900`.
  - `ui/Button` (cva, props `arrow`/`size`) ainda existe p/ casos genéricos, mas
    **prefira os CTAs acima** (são os fiéis ao original).
- **Largura (container REAL do site):** `mx-auto w-full max-w-[1520px] px-6 md:px-24`
  (px-24 = 96px), **sem teto abaixo de 1520** → conteúdo 1248 em 1440; em telas largas
  trava em 1520 (margens crescem, cards não grudam na borda). Blocos de **cards largos**
  (Ingressos, Depoimentos) usam **wrapper interno `max-w-[1174px]`**. ⚠️ O antigo
  `max-w-[1450px] px-12` estava ERRADO (ver §13.4). Seções de texto centrado podem usar
  o `Container` (max-w-1380/px-96) sem problema (o texto é mais estreito mesmo).
- **Elemento que cruza a divisa de 2 seções** (ex.: vetor "2" Países→Ingressos):
  mora na 1ª seção (sem `overflow-hidden`), transborda; a 2ª seção fica com **fundo
  transparente + `z-10`** p/ o elemento transparecer por baixo, conteúdo por cima.
- **Alinhar a base de 2 colunas** lado a lado (ex.: card do mapa × grid de hotéis):
  usar **`md:items-end`** no flex (encosta a base das duas), NÃO `items-stretch`
  (que estica e cria respiro interno nos cards). Proporção de largura via
  `md:flex-1` vs `md:flex-[N]` + **`md:min-w-0`** nas duas (senão o grid trava na
  largura do conteúdo e ignora a proporção).
- **Títulos:** destaque em gradiente laranja→vermelho via `text-gradient-cta`
  (1 frase numa linha); quando o original mostra **palavra laranja + palavra
  vermelha separadas**, usar cores sólidas `text-primary` / `text-primary-end` e
  forçar a quebra com `<br className="hidden md:block" />`.
- **Imagens com efeito embutido:** antes de recriar glow/orbe/ring em CSS,
  **conferir se o efeito já vem na imagem** (ex.: os orbes dos cards de Features já
  vêm na própria `out25-icon-public01..04.avif` 128×128 — renderizar o `<Image>`
  direto, sem wrapper). O Felipe pode mandar o HTML do original em caso de dúvida.
- **Divisória entre seções:** `ui/Divider` (full-bleed, edge-to-edge).
- **Dados estáticos** sempre em `src/config/*` (nada hardcoded no JSX das seções).

---

## 12. Pontos de atenção / riscos

- **Integração YayForms → Datacrazy:** validar como o YayForms envia leads (nativo,
  webhook, etc.) e o mapeamento de campos custom (sck, src, utm_*).
- **`data-yf-transitive-search-params`:** confirmar sintaxe exata na doc do YayForms
  (provável lista de params separada por vírgula).
- **Persistência de UTMs:** com navegação na LP, garantir que params sobrevivem até o submit.
- **Pixel perfect:** vale 5%, mas é o cartão de visitas — conferir sempre contra os
  screenshots. Não sobre-investir aqui em detrimento da integração (75%).
- **Assets:** alguns formatos são `.avif`/`.webp`; garantir suporte e fallback.
- **Prazo 72h:** monitorar; se necessário, comunicar antes do vencimento.

---

## 13. Modus operandi de revisão pixel-perfect (engenharia reversa do HTML real)

> Método firmado na revisão de Navbar/Hero. **A partir daqui, toda revisão de
> fidelidade de uma seção SEGUE este processo.** A regra de ouro é: **medir, não
> chutar.** Nada de conclusão "no olho" — comparar números computados do nosso
> render contra os do original.
>
> **✅ Status: revisão pixel-perfect CONCLUÍDA no desktop E no mobile (parte visual
> 100% finalizada).** Este §13 fica como REFERÊNCIA do método, caso o Felipe peça um
> ajuste visual pontual no futuro. Para mobile, lembrar: abrir em **viewport mobile
> (375×812)**, abaixo do `md:` (768px), e medir/comparar as classes do estado base
> (não as `md:`). ⚠️ Playwright só quando o Felipe mandar (ver memória de feedback).

### 13.1. Fontes de verdade para a revisão (ordem)
1. **HTML renderizado do site ORIGINAL** — é a fonte mais confiável (mais até que a
   `docs/lp1-doc.md` e os screenshots). O Felipe cola o HTML de cada seção, OU
   buscamos direto no site de referência **`https://lp3.outlierxp.com.br`**.
2. **HTML renderizado do NOSSO** (`http://localhost:3000/lp1`) — o que precisa bater.
3. `docs/lp1-doc.md` + screenshots — apoio secundário (medidas menos confiáveis).

### 13.2. Ferramenta: Playwright headless (skill `webapp-testing`)
- Medir **estilos computados e geometria** dos dois lados e comparar número a número:
  `getComputedStyle()` (fontFamily, fontWeight, fontSize, letterSpacing, border,
  boxShadow, transitionDuration, etc.) e `getBoundingClientRect()` (width, height,
  top/left/right) dos elementos equivalentes.
- O dev server normalmente já está rodando em **`:3000`**; o site original abre numa
  segunda `page`/`context` (viewport **1440×900** para o desktop).
- **Cuidados que já nos pegaram:**
  - Ao selecionar elemento por `querySelector`, cuidado com **duplicatas** (ex.: há
    dois `a[href="#ingressos"]` no header — o link do menu e o botão CTA). Filtrar
    (`!el.closest('nav')`) pra pegar o certo.
  - Classes com valor arbitrário aparecem **escapadas** no CSS (`border-\[\#FF7D12\]`,
    `shadow-\[0px_4px...\]`) — busca por substring "crua" dá **falso-negativo**.
  - **Largura cross-site não compara direto** se os arquivos de fonte diferem
    (métricas diferentes). Comparar **mesma fonte** ou medir o efeito final.

### 13.3. Passo a passo por seção
1. Obter o HTML original da seção (Felipe cola ou buscar em `lp3.outlierxp.com.br`).
2. Ler o nosso componente e comparar **classe por classe** com o original.
3. Medir os dois com Playwright (computed + geometria) e **listar as divergências
   priorizadas** (o que afeta layout/fonte primeiro; detalhes depois).
4. Corrigir replicando **fielmente** o original (inclusive quirks dele).
5. **Re-medir** pra confirmar o match (ex.: "nav 558px = original 558px ✅").
6. Conferência visual final (screenshot lado a lado) e seguir.
7. Commit próprio por seção, **pedindo permissão antes** (ver §4.2).

### 13.4. Catálogo de lições aprendidas (checar SEMPRE)
- **Fonte (Tomato Grotesk):** usar os **arquivos EXATOS do original** (estão em
  `src/fonts/tomato-grotesk/`, baixados de `lp3.outlierxp.com.br/fonts/tomato/`). O
  original só publica **300/400/700/900** — **não há 500 nem 800**. Logo
  `font-medium` (500) renderiza **400** e `font-extrabold` (800) renderiza **900**:
  isso é proposital, replica o render real. Conferir `@font-face` do original vs
  nosso quando "parecer outra fonte".
- **Botões — largura:** o original costuma usar **largura FIXA** (`w-full max-w-[Npx]`,
  muitas vezes **sem padding**), não largura por conteúdo. Largura por conteúdo
  "mexe" conforme a fonte e **desloca os vizinhos** (em `justify-between`). Ex.: CTA
  do header = **242px fixo**; CTA do hero = `max-w-[300px] md:max-w-[360px] md:w-full`.
- **Espaçamento que "stacka":** o original às vezes tem **`gap-[Npx]` + `space-x-1`
  juntos** → o espaçamento efetivo é a **soma** (ex.: menu = `34px` + `4px` = **38px**).
- **Container do header:** o original **não usa `items-center`** (fica `stretch`):
  os itens esticam até a altura do logo e cada um centraliza o próprio conteúdo —
  é assim que o CTA sem padding pega a altura certa.
- **Background:** conferir o **modo de dimensionar** — o original usa
  `bg-[length:1920px_auto] bg-top` (largura fixa, ancorado no topo), **não `bg-cover`**.
  E a **imagem de fundo pode já conter elementos** (ex.: no hero os palestrantes e o
  glow vêm embutidos em `out25-new-bghero.avif` 1920×810) — nesse caso **não** empilhar
  imagem sobreposta + overlay; é uma peça só.
- **Ícones SVG:** replicar **fielmente**, incluindo os gradientes — o original usa
  vários `<linearGradient gradientUnits="userSpaceOnUse">` (um por traço, com
  coordenadas próprias). Um único gradiente `objectBoundingBox` por path fica
  "quebrado"/diferente. Copiar os `defs` exatos.
- **Altura fixa p/ cortar cascateamento de layout shift:** se um shift de 1px dentro
  de uma seção empurra a seção de baixo, **fixar a altura** da seção (= a altura do
  original) decoupla o conteúdo do fluxo. Ex.: hero `md:h-[761px]` (com folga abaixo
  do conteúdo). Validar com Playwright que crescer o conteúdo **não move** a próxima.
- **Pesos/tamanhos de texto:** classes podem mascarar o render real (ex.:
  `text-sm md:text-lg ... text-[16px]` → no desktop vence o `md:text-lg` = 18px).
  Medir o `fontSize` computado, não confiar na leitura da classe.
- **Tailwind v4 + Turbopack — recompile stale:** edição em `globals.css`/tokens às
  vezes **não recompila** (mudança em componente `.tsx` via HMR pega; a do CSS não).
  Sintoma: regra correta no arquivo, mas **ausente no CSS servido** (computed volta o
  default). Forçar recompile (ex.: envolver em `@layer base { ... }` / reeditar) e
  **confirmar no CSS servido** que a regra está lá.
- **⚠️ Nosso Tailwind v4 ≠ o v3 do original (a maior fonte de bugs sutis):** o mesmo
  nome de classe pode render DIFERENTE. **Regra de ouro: medir o COMPUTED (cor exata,
  `transitionDuration`, `lineHeight`, `fontSize`), nunca confiar no nome da classe.**
  Casos já pegos:
  - **Cores nomeadas diferem:** `gray-300` do original = **`#FAFAFA`** (customizado);
    no nosso v4 `gray-300` = `#d1d5db` (default, mais escuro/frio). Ex.: fundo dos
    cards/pills de ingressos é `rgba(250,250,250,0.05)` → usar **`#fafafa`** explícito
    (`bg-[#fafafa]/5`), não `gray-300`. **Sempre medir o `backgroundColor` computado.**
  - **`line-height` na cascata:** `text-lg` traz line-height `28px`; no v3 deles o
    `text-lg` vence o `leading-none`, no nosso v4 o `leading-none` vence (18px). Resultado:
    botão 3px mais baixo. Replicar o render real forçando **`md:leading-7`** (28px).
  - **Duração de transição (shadcn quirk):** botões do original têm `duration-[1000ms]`
    ou `duration-[500ms]` na classe, MAS o `transition-colors` da base shadcn (150ms)
    **vence na cascata** → o site renderiza **150ms**. Replicar **150ms** (medir, não ler
    a classe). Vale p/ TODOS os CTAs.
  - `group-hover:inline` vence `md:hidden` por especificidade (em v3 e v4) → a seta ↗ do
    CTA **aparece no hover no desktop** (medir `display`/`opacity` em repouso vs hover).
- **Background compartilhado por VÁRIAS seções (CSS, não `<img>`):** o original aplica
  **`background-image` CSS num único `<div>`/`<section>` que envolve N seções**, com
  `bg-no-repeat` + tamanho/âncora fixos — **nunca `<Image fill object-cover>`**. Padrões
  vistos: Palestrantes+Público+Depoimentos = 1 wrapper com `bg-[length:100%_auto]
  bg-bottom` (palco ancorado na BASE; topo fica preto); Países = `bg-[length:1920px_auto]
  bg-top` na própria section (Terra ancorada no TOPO). Medir `backgroundSize`/`Position`.
- **Container real do site = `max-w-[1520px]` + `px-96` (sem teto abaixo de 1520):** em
  1440 → conteúdo **1248px**; em telas largas trava em 1520 (margens crescem). Blocos de
  cards largos (Ingressos, Depoimentos) ficam num **wrapper interno `max-w-[1174px]`**.
  ⚠️ A convenção antiga `max-w-[1450px] px-12` estava ERRADA (cards grudavam na borda em
  telas largas) — usar o 1520/px-96. Medir a margem `viewport - card.right` nos dois.
- **Altura por padding (não `min-height`):** seções como Países têm altura = a imagem de
  fundo (ex.: 894px) via `pt-[..] pb-[..]` (pb gigante). Um **elemento que cruza a divisa
  posicionado em `top-[N%]`** depende dessa altura → replicar o **padding exato** do
  original p/ ele cair no mesmo ponto (medir `secHeight` e `top` do elemento).
- **Ícones que encolhem com o texto (`flex-shrink`, NÃO `shrink-0`):** os checks verdes
  dos benefícios de ingressos **não são `shrink-0`** no original — encolhem (26→~23px,
  mantendo o círculo via preserveAspectRatio) quando o texto é longo, e o texto fica num
  **`<div flex>` com `flex-basis: fit-content`**. Replicar essa estrutura p/ os ícones
  baterem **item a item** (medir largura de CADA ícone, não só de um).
- **Seletor: `id` em lugar inesperado + duplicados.** No original o `id="ingressos"` está
  no **grid dos cards**, não na `<section>` (usar `[data-section="tickets"]`). E há vários
  `a[href="#ingressos"]` (link do menu + CTAs de cada seção) → filtrar por seção/contexto.

> **✅ Mobile concluído** (estas pendências foram todas resolvidas): **menu hambúrguer**
> (drawer Radix), **carrosséis** de Features e Depoimentos, **CTAs centralizados**, **bg
> mobile** de Países, **overflow horizontal** (glow do Local), play-on-click + CTA mobile
> do vídeo. Histórico mantido só como referência do método.

---

## 14. Criação da LP2 via Figma MCP (da comunidade) — ✅ CONCLUÍDA

> **✅ LP2 já construída** (Figma node 8304-51 → `src/app/lp2/`, ver §11). Esta
> seção fica como REFERÊNCIA do método/setup do MCP, caso seja preciso ajustar a
> LP2 ou montar uma LP3 a partir do Figma.
>
> A **LP2 foi reconstruída a partir de um arquivo do Figma**, lendo o design via
> **MCP**. Existe o MCP **oficial** do Figma (Dev Mode MCP, roda dentro do app
> desktop do Figma) e um da **comunidade** — **vamos usar o da comunidade**:
> **Framelink Figma MCP** (`figma-developer-mcp`, repo `GLips/Figma-Context-MCP`).
> Ele chama a **REST API do Figma** e devolve o layout/estilos já simplificados pro
> agente gerar código — não depende do app desktop nem do plano Dev Mode.

### 14.1. Pré-requisitos
- **Figma personal access token.** No Figma: avatar → **Settings → Security →
  Personal access tokens → Generate new token**. Dar permissão de **leitura** em
  **"File content"** e **"Dev resources"**. Guardar o token (começa com `figd_...`).
- ⚠️ **Nunca commitar o token.** Ele vai numa env var (`FIGMA_API_KEY`), não
  hardcoded no `.mcp.json`.

### 14.2. Configurar o MCP no Claude Code
Opção A (a que usamos) — `.mcp.json` na raiz do projeto (escopo do projeto,
versionável; a chave fica fora via expansão de env `${...}`). **Já existe no repo:**
```json
{
  "mcpServers": {
    "framelink-figma": {
      "command": "npx",
      "args": ["-y", "figma-developer-mcp", "--stdio", "--image-dir=public/images/lp2"],
      "env": { "FIGMA_API_KEY": "${FIGMA_API_KEY}", "DO_NOT_TRACK": "1" }
    }
  }
}
```
- `--image-dir=public/images/lp2` → onde o `download_figma_images` salva os assets
  (sem isso, ele cai no cwd do servidor, que nem sempre é a raiz do projeto).
- `DO_NOT_TRACK=1` → desliga a telemetria do Framelink.
- Exportar a chave antes de abrir o Claude Code: `export FIGMA_API_KEY=figd_xxx`.
- ⚠️ **Tokens do Figma expiram.** Se as tools derem `403 Token expired`, gerar um
  token novo (§14.1) e reexportar a env. Validar rápido com:
  `curl -s -H "X-Figma-Token: $FIGMA_API_KEY" https://api.figma.com/v1/me`.
- O `.mcp.json` é **escopo de projeto** → o Claude Code pede aprovação dele e só
  carrega o server **ao (re)iniciar** a sessão (`/mcp` lista o status).

Opção B — via CLI (registra no escopo local da máquina):
```bash
claude mcp add framelink-figma -- npx -y figma-developer-mcp --figma-api-key=$FIGMA_API_KEY --stdio
```
Conferir com `claude mcp list` / `/mcp`. No Windows, prefixar o `command` com
`cmd /c` (`"command": "cmd", "args": ["/c", "npx", ...]`).

### 14.3. Tools que o MCP expõe
- **`get_figma_data`** — busca a estrutura/layout/estilos de um arquivo ou de um
  **node específico**. Params principais: `fileKey` (a chave do arquivo) e
  `nodeId` (o node do frame/seção). É a fonte da verdade pra recriar o design.
- **`download_figma_images`** — baixa os **assets** (PNG/JPG/SVG) referenciados no
  node (imagens, ícones, logos) pra uma pasta local. Usar pra popular os assets da
  LP2 (ex.: `public/images/lp2/...`).

### 14.4. Extrair `fileKey` e `nodeId` do link do Figma
Um link tem a forma:
```
https://www.figma.com/design/<FILE_KEY>/<nome>?node-id=<NODE_ID>
```
- `FILE_KEY` = o trecho logo após `/design/` (ex.: `KhdDl0T5xLwOjUJHB1g0SA`).
- `NODE_ID` = o valor de `node-id` na query. Na URL vem com hífen (ex.: `8304-51`);
  na API equivale a `8304:51` — o MCP aceita a forma da URL.
- Pra pegar o link de um frame/seção: selecionar o frame no Figma → **Copy link to
  selection**.

### 14.5. Fluxo pra reconstruir a LP2
1. Pegar o link do Figma da LP2 (idealmente por frame/seção, não o arquivo inteiro —
   `get_figma_data` por node é mais preciso e barato que puxar o arquivo todo).
2. Rodar `get_figma_data` (fileKey + nodeId) e ler o layout/estilos retornados.
3. Rodar `download_figma_images` pros assets daquele node → salvar em
   `public/images/lp2/`.
4. Implementar **seção a seção** seguindo as MESMAS convenções da LP1 (§4, §11):
   componentes em `src/components/lp2/sections/`, UI de marca em
   `src/components/lp2/ui/`, dados estáticos em `src/config/lp2/`, reusando os
   primitivos genéricos de `@/components/ui`. Página em `src/app/lp2/page.tsx`.
5. Aplicar o mesmo rigor pixel-perfect do §13, mas agora com o **Figma como fonte
   primária** (via MCP) em vez do HTML do site original.

> **Observação:** o Framelink MCP **lê** o Figma (design → dados), ele **não gera os
> componentes sozinho** — quem escreve o React/Tailwind seguindo as convenções do
> projeto é o agente. O MCP é a ponte de leitura fiel do design.

---

## 15. Arquitetura de Tracking (GTM + Meta dedupe) — onde mora cada coisa

> Estado: **PageView 100% fechado** — client-side + CAPI server-side + Advanced Matching
> (GTM + `trackEvent`/`trackMetaEvent` + Pixel no browser E na CAPI, com geo
> normalizada/hasheada e dedupe por `event_id`). A **tag do Meta Pixel no GTM já está
> configurada**. O fluxo está **pronto pra receber os dados do Lead** (nome/e-mail/telefone):
> falta só **chamar `trackMetaEvent("Lead", ...)`** no submit (Fase 2, com o YayForms) e
> criar a tag de conversão `Lead` no GTM. Esta seção é o mapa de ONDE criar cada peça.

### 15.1. Onde fica cada coisa (regra de pasta)
- **`src/components/tracking/`** → tudo que é **componente React** de analytics
  (montado no `layout.tsx` global, então vale p/ TODAS as LPs):
  - `GoogleTagManager.tsx` → `GoogleTagManagerScript` (snippet `gtm.js`, `next/script`
    `afterInteractive`) + `GoogleTagManagerNoScript` (iframe fallback). Lê
    `process.env.NEXT_PUBLIC_GTM_ID`; **se a env não existir, não injeta nada**.
  - `PageViewTracker.tsx` (`"use client"`) → chama `trackMetaEvent("PageView")` no load e
    a cada mudança de `usePathname()` (navegação client-side entre LPs também conta).
    Usa a grafia padrão da Meta (`PageView`) no dataLayer e na CAPI.
- **`src/tracking/`** → **lógica** de tracking que NÃO é componente. Marcar sempre se o
  arquivo é client ou server:
  - `trackMetaEvent.ts` **[client]** → **orquestrador**: gera `event_id`, lê `_fbp`/`_fbc`,
    `POST /api/meta` (com PII do lead se houver), e empurra o `user_data` (hasheado, que
    o servidor devolve) no dataLayer via `trackEvent`. **Reusar p/ PageView e Lead.**
  - `trackEvent.ts` **[client]** → push no dataLayer + evento custom; aceita `event_id`
    nos params (p/ casar com a CAPI) e expõe `newEventId()`.
  - `metaCookies.ts` **[client]** → lê os cookies `_fbp`/`_fbc` do Pixel (lê `document`).
  - `normalize.ts` **[puro]** → regras de normalização do Advanced Matching (ver §15.5).
  - `advancedMatching.ts` **[server]** → `sha256Hex` + `buildUserData` (normaliza + hasheia
    → monta o `user_data`). `import "server-only"`.
  - `meta.ts` **[server]** → envia o evento pra Meta CAPI. Tem `import "server-only"`
    (nunca pode ir ao client) e usa o token secreto. **Só importar em código server**.
  - `mock.ts` → geo hardcoded (`MOCK_GEO`) p/ DEV LOCAL — fallback dos headers da Vercel.
- **`src/app/api/meta/route.ts`** (`runtime = "nodejs"`) → o **Route Handler** que liga
  client→server. Recebe o POST, completa `client_ip_address`/`client_user_agent` (headers)
  e a **geo dos headers da Vercel** (`x-vercel-ip-country`/`-country-region`/`-city`; em
  local cai no `MOCK_GEO`, só fora de prod), chama `buildUserData` → `sendMetaEvent` e
  **devolve o `user_data` hasheado** pro cliente pôr no dataLayer. Sempre responde 200.
- **`src/lib/tracking.ts`** → reservado p/ **captura/persistência de UTM/SCK/SRC** (Fase
  2, ainda a fazer). Não confundir com `src/tracking/` (disparo de eventos).
- **Envs:** `NEXT_PUBLIC_GTM_ID` (client). **Meta CAPI (server, SEM `NEXT_PUBLIC` — token
  secreto):** `META_PIXEL_ID`, `META_CAPI_TOKEN`, opcionais `META_GRAPH_API_VERSION`
  (default `v21.0`) e `META_TEST_EVENT_CODE` (Test Events). Sem credenciais, a
  `sendMetaEvent` faz **no-op (`skipped`)** — não quebra dev/local. Tudo em
  `.env.example`; `.env`/`.env.local` fora do git (`.gitignore` tem `!.env.example`).

### 15.2. Como o `trackEvent` funciona (a ponte da dedupe)
`trackEvent(eventName, params?)` (`src/tracking/trackEvent.ts`):
1. Gera um **`event_id`** com `crypto.randomUUID()`.
2. Garante `window.dataLayer` e dá `push({ event: eventName, event_id, ...params })`.
3. A chave `event` faz o GTM **acionar** (trigger tipo **Custom Event** com esse nome).
4. **Retorna o `event_id`** → o MESMO id deve ir no disparo **server-side (CAPI)**, pra
   a Meta **deduplicar** o evento que chega pelo Pixel (browser) e pela CAPI (servidor).

> Quem chama decide o **nome do evento** (ex.: `"pageView"`, `"lead"`). O nome é o que
> o GTM usa como acionador — combinar nome aqui ↔ trigger no GTM.

### 15.3. Convenções de tracking (REUSAR)
- **Novo evento de conversão** (ex.: submit do form): chamar `trackEvent("lead")` no
  ponto de disparo, **guardar o `event_id` retornado** e mandar esse mesmo id no
  payload da CAPI (quando ela existir) p/ casar a dedupe.
- **Acionador no GTM:** sempre **Custom Event** com o nome passado ao `trackEvent`
  (não usar o trigger nativo "Page View" do GTM — nossos eventos já carregam `event_id`).
- **`event_id` no GTM:** ler via **Data Layer Variable** `event_id` e repassar tanto ao
  Pixel (browser) quanto à CAPI (server) — é a chave da deduplicação.
- **UTM/SCK/SRC nos eventos:** quando a `lib/tracking.ts` (Fase 2) existir, passar os
  params no 2º arg do `trackEvent` (`params`) p/ entrarem no mesmo push do dataLayer.

### 15.4. Fluxo server-side (Meta Conversions API) — via `trackMetaEvent`
Todo evento (PageView, Lead) sai por **dois caminhos com o MESMO `event_id`** (a Meta
deduplica). Orquestrado por `trackMetaEvent(eventName, lead?)`:
1. Gera o `event_id` (`newEventId`) e lê `_fbp`/`_fbc` (`metaCookies`).
2. **Servidor (CAPI):** `POST /api/meta` → o Route Handler completa IP/UA (headers) +
   geo (headers da Vercel / `MOCK_GEO`), `buildUserData` **normaliza + hasheia**, a
   `meta.ts` envia pro Graph API, e a rota **devolve o `user_data` hasheado**.
3. **Browser (Pixel via GTM):** `trackEvent(eventName, { event_id, user_data })` empurra
   o evento custom + o `user_data` (já hasheado) no dataLayer → a tag do Meta Pixel no
   GTM dispara lendo o `event_id` (Data Layer Variable) e o `user_data` p/ Advanced
   Matching no browser. Nome na **grafia padrão da Meta** (`PageView`, `Lead`).
- **Dedupe:** Pixel e CAPI casam por **(mesmo `event_name`) + (mesmo `event_id`)**.
- **Resiliência:** se o `POST /api/meta` falhar, o evento ainda é disparado no GTM (sem o
  `user_data` do servidor) — tracking não quebra a navegação.
- **Race condition aceita no PageView:** no 1º load o Pixel pode não ter setado
  `_fbp`/`_fbc`; vai **sem** eles (ok pro PageView). Navegações seguintes já têm.
- **PageView × Lead:** o PageView leva só **localização** (geo). O **Lead** (Fase 2, no
  submit) leva também **nome/e-mail/telefone** — basta chamar `trackMetaEvent("Lead",
  { fullName, email, phone })`; a normalização/hash já está pronta.

### 15.5. Regras de normalização do Advanced Matching (`normalize.ts`)
Tudo é normalizado e **depois hasheado em SHA-256 (hex, 64 chars)**, indo no `user_data`
como **array de 1 hash** (`"ct": ["<sha256>"]`). Não-hasheados: `client_ip_address`,
`client_user_agent`, `fbp`, `fbc`.

| Campo | Origem | Regra | Ex. |
|---|---|---|---|
| `country` | header `x-vercel-ip-country` | caixa baixa | `BR`→`br` |
| `st` | header `x-vercel-ip-country-region` | caixa baixa | `SP`→`sp` |
| `ct` | header `x-vercel-ip-city` | URL-decode → caixa baixa → sem acento → só `[a-z0-9]` | `São Paulo`→`saopaulo` |
| `em` | form | trim + caixa baixa (mantém `@` e `.`) | `Fulano.Detal@Gmail.com`→`fulano.detal@gmail.com` |
| `fn`/`ln` | form (nome completo) | **split** no 1º espaço (antes=fn, resto=ln) → caixa baixa, sem acento/pontuação/espaço | `Luiz Felipe...`→fn `luiz`, ln `felipe...` |
| `ph` | form | só dígitos (DDI+DDD+número) | `+55 (11) 99999-8888`→`5511999998888` |

- **Nome completo com 1 palavra só** → manda só `fn` (sem `ln`).
- **Geo só funciona na Vercel** (headers `x-vercel-ip-*`); em local usa `MOCK_GEO`
  (`mock.ts`), aplicado **só fora de produção**.
- **Tudo que vai pro evento também vai pro dataLayer** (os hasheáveis já hasheados),
  porque o servidor devolve o `user_data` e o `trackMetaEvent` faz o push.
- **Debug — duas versões no dataLayer:** a rota devolve `user_data` (hasheado, idêntico ao
  enviado à Meta) **e** `user_data_raw` (mesmos campos normalizados **sem hash**). Os dois
  vão pro dataLayer; **só o hasheado vai pra Meta**. O `user_data_raw` é só p/ conferência.

---

## 16. Integração CRM (Datacrazy) — LP1 (lead scoring) e LP2 (qualificação binária) ✅

> Cobre os requisitos §2.3 (CRM) e §2.4 (UTM/SCK/SRC chegam ao CRM). **Implementado e
> testado para as DUAS LPs.** Cada LP tem fluxo próprio (form, pipeline e regra de
> qualificação diferentes), mas **compartilham o mesmo client + auth** do Datacrazy.
> Tudo é **server-side** (roda no webhook do YayForms).
>  - **LP1** → lead **scoring** 0–100 → faixa → stage (ver §16.1).
>  - **LP2** → qualificação **binária** ("Já vende online?" Sim/Não) → stage (ver §16.7).
>
> **Testes:** tudo coberto por **vitest** (instalado neste trabalho; `npm test`,
> `vitest.config.ts` com alias `@` + stub de `server-only`). Os testes mockam `fetch`
> e o módulo de auth — não batem na rede. **47 testes** (LP1 + LP2).

### 16.1. O fluxo ponta a ponta (LP1)
```
submit no YayForms → webhook POST /api/webhooks/yayforms/lp1
  → verifica assinatura HMAC (§ já existente, lib/yayforms.ts)
  → extractLp1Lead(payload)      [respostas + identidade + UTM/SCK/SRC + geo]
  → scoreLp1Lead(lead)           [score 0–100 + faixa]  (ver docs/gameficacao-lp1.md)
  → findOrCreateLead(contato)    [dedupe por e-mail]
  → createBusiness(stage da faixa)
  → atualiza ~14 campos adicionais do negócio, UM A UM, com espaçamento (350ms)
  → responde 200 SEMPRE (mesmo em erro: evita reenvio que duplicaria negócio)
```

### 16.2. Onde mora cada coisa
- **`src/lib/leadScore/`** — pontuação (genérico-ish, mas hoje calibrado p/ a LP1):
  - `types.ts` — `Lp1Lead`, `LeadScoreResult`, `Faixa` (`super-quente|quente|morno|frio`),
    tipos do payload do YayForms (`YayFormsPayload/Response/Answer/Geolocation`).
  - `extract.ts` — `extractLp1Lead(payload)`: acha as perguntas pelo `fieldTitle`
    (normalizado, tolerante a acento/caixa), lê `content` (string **ou** array→1º item),
    pega `hiddenFields.ingresso`, `tracking.utm_*`, `hiddenFields.sck/src`, e a geo de
    `response.geolocation` (`city`/`state`/`country_name`).
  - `score.ts` — `scoreLp1Lead(lead)`: modelo **puramente aditivo**
    (faturamento + momento + ingresso + objetivo). Casa a resposta crua contra as
    tabelas por texto normalizado; objetivo sem match = "Outra" (0 pts + guarda
    `objetivoOutro`). Deriva `faixa` + `classificacao` (tag).
  - `text.ts` — `normalizeText` compartilhada (NFD + `\p{Diacritic}` + lower + trim).
  - `config/lp1/leadScore.ts` — **TABELAS** (pontos por resposta P1–P4 + faixas).
    Fonte: `docs/gameficacao-lp1.md`.
- **`src/lib/datacrazy/`** — client do CRM (genérico, reusável pela LP2):
  - `auth.ts` — **a auth do Datacrazy NÃO é Bearer estático**: é Firebase Identity
    Toolkit. `getDatacrazyToken()` faz sign-in (e-mail/senha → `idToken`, expira ~1h),
    **cacheia em memória** (margem 60s) e renova. `clearDatacrazyToken()` invalida.
  - `client.ts` — `findLeadByEmail` (filtra e-mail EXATO, a busca é fuzzy), `createLead`,
    `findOrCreateLead`, `createBusiness`, `updateBusinessField`. Todo request passa por
    `datacrazyFetch` que injeta o Bearer e, **em 401, regenera o token e tenta 1×**.
  - `syncLp1Lead` (`syncLp1.ts`) — **a orquestração ESPECÍFICA da LP1** (extract → score →
    contato → negócio → campos com espaçamento).
  - `syncLp2Lead` (`syncLp2.ts`) — **a orquestração ESPECÍFICA da LP2** (extract → qualifica →
    contato → negócio → campos com espaçamento). Espelha o `syncLp1`, sem scoring. Ver §16.7.
  - `config/lp1/datacrazy.ts` — **IDs do tenant (LP1)**: `STAGE_BY_FAIXA` (stage por faixa) e
    `BUSINESS_FIELD_IDS` (id de cada campo adicional do negócio).
  - `config/lp2/datacrazy.ts` — **IDs do tenant (LP2)**: `PIPELINE_ID`, `STAGE_BY_QUALIFICACAO`
    (qualificado/desqualificado) e `BUSINESS_FIELD_IDS` (UTM/sck/src/geo iguais aos da LP1 +
    os próprios "Já vende online?" e "CPF/CNPJ").
- **`src/lib/leadLp2/`** — extração + qualificação da LP2 (espelha o `leadScore`, sem score):
  - `types.ts` — `Lp2Lead`, `QualificacaoLp2` (`qualificado|desqualificado`).
  - `extract.ts` — `extractLp2Lead(payload)` (identidade + CPF/CNPJ + "Já vende online?" +
    UTM/sck/src + geo) e `qualifyLp2Lead(lead)` (Sim → qualificado; resto → desqualificado).
    Reusa `normalizeText` + os tipos de payload do `leadScore`.
- **`src/app/api/webhooks/yayforms/[lp]/route.ts`** — roteia por LP: `lp1`→`syncLp1Lead`,
  `lp2`→`syncLp2Lead`. `maxDuration = 60` (os updates com espaçamento passam dos 10s default).

### 16.3. Envs (SEGREDOS — sem `NEXT_PUBLIC`; `.env.example` atualizado)
- `DATACRAZY_EMAIL`, `DATACRAZY_PASSWORD` — login do CRM.
- `DATACRAZY_AUTH_KEY` — API key do Identity Toolkit (param `key` do sign-in do Firebase).
- `DATACRAZY_API_URL` — **opcional**, override do base (default `https://crm.g1.datacrazy.io/api/crm`).
- `auth.ts` **nunca loga** o corpo da request (tem a senha).

### 16.4. Mapeamento dos campos no Datacrazy (LP1)
- **Contato (`/leads`):** `name`, `email`, `phone`, `tags`.
- **Negócio (`/businesses`):** `{ stageId, leadId }`. O `stageId` sai de `STAGE_BY_FAIXA[faixa]`.
- **Campos adicionais (`POST /additional-fields/business/:dealId/:fieldId` body `{value}`):**
  utm_* / sck / src; Cidade/Estado/País (do geo); faturamento/momento/objetivo (respostas
  cruas); "Ingresso de Interesse" (hidden). **Pula campo vazio**; um campo que falha é
  best-effort (não derruba o negócio). **"Já vende online?" é EXCLUSIVO da LP2** (não entra na LP1).
- ⚠️ **A API do Datacrazy não é oficial** (IDs capturados via DevTools). Por isso o
  **espaçamento** entre requests e o cuidado de não martelar. Se o pipeline/campos forem
  recriados, **os IDs mudam** → reextrair e atualizar `config/lp1/datacrazy.ts`.

### 16.5. Decisões pendentes (registrar quando o Felipe confirmar) — vale p/ LP1 e LP2
- **Estado** → hoje vai o nome completo (`geolocation.state`, ex.: "Rio Grande do Sul");
  alternativa: UF (`geolocation.region`, ex.: "RS").
- **País** → hoje vai `country_name` ("Brazil", em inglês); alternativa: `country_code` ("BR").
- **Score numérico** (LP1) não é gravado (não há campo no CRM) — a qualificação fica **só no stage**.

### 16.6. Como foi feita a replicação na LP2 (✅ feito)
Seguiu a receita "espelhar a LP1, trocando só o que muda". O **client + auth** (`auth.ts`,
`client.ts`) foram **reusados sem mudança**. O que é específico da LP2:
1. `src/lib/leadLp2/` (types + extract) — **sem scoring**: a qualificação é binária.
2. `config/lp2/datacrazy.ts` — pipeline + stages + IDs dos campos.
3. `src/lib/datacrazy/syncLp2.ts` — orquestração espelhando `syncLp1` (mesmo **espaçamento**
   de 350ms e **200-sempre** no webhook).
4. `route.ts` — branch `lp2`→`syncLp2Lead`.
5. Testes vitest (`leadLp2/extract.test.ts` + `datacrazy/syncLp2.test.ts`).

### 16.7. Mapeamento da LP2 (o que difere da LP1)
- **Fluxo:** `extractLp2Lead` → `qualifyLp2Lead` → `findOrCreateLead` → `createBusiness(stage da
  qualificação)` → preenche **12 campos adicionais** com espaçamento → 200 sempre.
- **Qualificação (binária, sem score):** pergunta **"Já vende online?"** (opções **"Sim"** e
  **"Ainda Não"**) → `Sim` = **qualificado**; qualquer outra (`Ainda Não`/vazio) = **desqualificado**
  (whitelist do "Sim", conservador). Define o stage no pipeline da LP2 (`PIPELINE_ID = 94a4a373-…`):
  qualificado `88c8779f-…`, desqualificado `a7f4b4dc-…`. O campo grava o valor cru ("Sim"/"Ainda Não").
- **Campos adicionais:** UTM_* / sck / src / cidade / estado / país → **mesmos IDs da LP1**
  (campos globais do CRM). **NÃO** tem faturamento/momento/objetivo/ingresso. **TEM** dois
  campos próprios: **"Já vende online?"** (`814da616-…`) e **"CPF/CNPJ"** (`f526f84d-…`).
- ⚠️ **Títulos das perguntas casados por substring tolerante** (`nome`/`cpf`/`mail`/`celular`/
  `vende`). Títulos reais do form: "Qual seu nome completo?", "Qual seu CPF/CNPJ?", "Qual seu
  melhor e-mail?", "Qual seu celular?", "Já vende online?". ⚠️ O telefone é **"celular"** (não
  "telefone"). Se a redação mudar, ajustar os termos em `leadLp2/extract.ts` (`findByTitle`).
- ⚠️ **A API do Datacrazy não é oficial** (IDs via DevTools) → espaçamento entre requests; se o
  pipeline/campos forem recriados, os IDs mudam → reextrair e atualizar `config/lp2/datacrazy.ts`.

### 16.8. LP2-1 — variante da LP2 com formulário NATIVO (sem YayForms)

**Por que existe:** a LP2-1 (`/lp2-1`) é uma **variante da LP2** que troca o embed do
YayForms por um **formulário nativo em React/Next**, integrando **direto** com o
Datacrazy (sem intermediário). Serve pra (a) **demonstrar domínio do fluxo ponta a
ponta** — captura, validação, geo e envio ao CRM feitos por nós, sem depender de
plataforma de form; (b) ter **controle total de UX** (máscaras, validação inline,
loading, toast); e (c) deixar uma base pra **A/B** entre "form de plataforma" (LP2) e
"form próprio" (LP2-1), já que o destino no CRM é o **mesmo**. O **visual do form** vem
do Figma "LPs 2025" (node **8304-77**).

**Princípio de reuso:** a LP2-1 **NÃO duplica** a integração da LP2 — ela reaproveita
tudo. Header/Hero/Footer são reexportados da LP2 (idênticos); só o `FormCard` é novo. No
back, o `syncLp2.ts` foi refatorado pra expor um **núcleo** `syncLp2LeadData(lead)` que
recebe um `Lp2Lead` **já montado** (não importa a origem). O webhook da LP2 continua
extraindo do payload do YayForms e chamando o núcleo; a LP2-1 monta o `Lp2Lead` direto
dos dados do form e chama o **mesmo** núcleo. **Mesma pipeline, mesma qualificação binária
e mesmos campos personalizados** da LP2 (§16.7).

**O que MUDA em relação à LP2 (a fonte dos dados):**
- **Dados do lead** → vêm direto do que o usuário preencheu (não de um payload de webhook).
- **UTM/SCK/SRC** → lidos no client de `window.location.search` e enviados no corpo do POST.
- **Geolocalização** → dos **headers da Vercel** (`x-vercel-ip-*`), **igual à rota da Meta**
  (`/api/meta`), com fallback no `MOCK_GEO` fora de produção. ⚠️ Como vem da Vercel, o
  **Estado** vai como **UF** (`SP`) e o **País** como **código** (`BR`) — diferente da LP2
  (geo do YayForms dava nome completo: "São Paulo" / "Brazil"). Decisão registrada — se for
  preciso bater igual à LP2, mapear UF→nome / código→português.
- **Resposta da rota** → ao contrário do webhook (200 sempre, pra não duplicar negócio em
  reenvio), aqui a resposta é **voltada ao usuário**: o client espera o resultado pra
  mostrar loading e toast. Em e-mail inválido responde **400**; em falha no CRM, **502**.
- **Sem espaçamento entre os campos:** a LP2-1 chama `syncLp2LeadData(lead, { fieldDelayMs: 0 })`
  — as chamadas já são **sequenciais** (`await` em cada `updateBusinessField`, só vai pro
  próximo quando o anterior conclui) e o `datacrazyFetch` reautentica + repete em 401. A LP2
  (webhook) **fica nos 350ms** já validados.

**Onde mora cada coisa:**
- `src/app/lp2-1/page.tsx` — espelha a shell da LP2 (glows/layout), importa do barrel `lp2-1`.
- `src/components/lp2-1/index.ts` — reexporta Header/Hero/Footer da LP2 + `FormCard` próprio.
- `src/components/lp2-1/sections/FormCard.tsx` — **form nativo** (client). Campos: Nome,
  CPF/CNPJ, E-mail, Celular, "Já vende online?". Interações: **máscara dinâmica de CPF/CNPJ**
  (vira CNPJ no 12º dígito), **máscara de celular** `(DD) NNNN-NNNN` → `(DD) NNNNN-NNNN` (9º
  dígito), **validação de e-mail** (borda vermelha + msg no blur). Estados visuais dos inputs
  por CSS puro (`:not(:placeholder-shown)` / `:focus` / `:invalid` no select). Submit com
  **spinner**, **reset dos campos** e **toast** on-brand.
- `src/components/lp2-1/ui/Toast.tsx` + keyframe `lp2-1-toast-in` no `globals.css` — toast
  fixo no rodapé, tema escuro + acento teal `#5BBED9`, auto-dismiss (4,5s) e botão de fechar
  (variante de erro em vermelho).
- `src/config/lp2-1/form.ts` — campos/textos do form (labels, placeholders, opções).
- `src/app/api/lp2-1/lead/route.ts` (`POST`, `runtime=nodejs`, `maxDuration=60`) — monta o
  `Lp2Lead` (form + UTMs do corpo + geo dos headers) e chama `syncLp2LeadData`.
- `public/images/lp2-1/` — SVGs do Figma do form (`shield-secure.svg`, `select-chevron.svg`).

**Evento `Lead` da Meta (Fase 3, fechado na LP2-1):** no submit, **depois** do CRM, o
`FormCard` chama `trackMetaEvent("Lead", { fullName, email, phone })` (§15). Isso dispara
o evento por **dois caminhos com o mesmo `event_id`** (dedupe): **CAPI server-side**
(`/api/meta` **normaliza + hasheia em SHA-256** nome/e-mail/telefone + geo dos headers) e
**browser** (push do evento custom `Lead` + `user_data` hasheado no **dataLayer**, pro GTM
acionar o Pixel). É a **vantagem da LP2-1 sobre a LP2**: como o form é nosso, dá pra mandar
o **Advanced Matching com PII** (nome/e-mail/telefone) no Lead — no embed do YayForms o
`event_id` vive dentro do iframe e não dá pra compartilhar (por isso lá só há o Pixel
nativo, sem CAPI própria — §webhook). Falta só, no **GTM**, criar o acionador Custom Event
`Lead` + a tag de conversão lendo `event_id`/`user_data` do dataLayer.
