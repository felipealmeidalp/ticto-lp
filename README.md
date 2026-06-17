# Outlier Experience 2025 — Landing Pages Ticto

Projeto de **landing pages de captura** desenvolvido como desafio técnico para a
vaga de **Gerente de Automações** da Ticto. Reproduz os layouts com alta fidelidade
visual e implementa o fluxo completo de captação: **formulário → CRM (Datacrazy) →
rastreamento de parâmetros (UTM / SCK / SRC)**, além de **tracking server-side** com
o Meta (Conversions API) via Google Tag Manager.

O repositório hospeda **três landing pages** sob rotas próprias:

| Rota | O que é |
|---|---|
| `/lp1` | Landing principal do evento **Outlier Experience 2025** (reconstrução pixel-perfect da página real). Formulário YayForms em overlay, com lead scoring no Datacrazy. |
| `/lp2` | Landing de cadastro (campanha *Ebulição* / sorteio de iPhone). Formulário YayForms embeddado inline, com qualificação binária no Datacrazy. |
| `/lp2-1` | Variante da `/lp2` com **formulário nativo** (React, sem YayForms), integrando direto ao Datacrazy + evento `Lead` da Meta com Advanced Matching. |

A raiz `/` redireciona automaticamente para `/lp1` (preservando os parâmetros da URL).

> **Demo online:** _a adicionar após o deploy_
> **URL de teste com parâmetros:** _a adicionar após o deploy_

---

## Como rodar localmente

### Pré-requisitos

- **Node.js 20+** (desenvolvido no Node 24)
- **npm** (vem com o Node)

### 1. Instalar as dependências

```bash
git clone <url-do-repositorio>
cd ticto-lp
npm install
```

### 2. Configurar as variáveis de ambiente

Copie o arquivo de exemplo e preencha conforme a necessidade:

```bash
cp .env.example .env.local
```

> **As três landing pages renderizam normalmente SEM nenhuma variável de ambiente.**
> As credenciais só são necessárias para **ligar as integrações** (formulário → CRM e
> tracking). Sem elas, esses serviços ficam em *no-op* gracioso — a UI funciona, mas o
> lead não chega ao CRM e os eventos não são enviados à Meta.

As variáveis estão agrupadas por integração em `.env.example`:

| Grupo | Variáveis | Necessária para |
|---|---|---|
| **Google Tag Manager** | `NEXT_PUBLIC_GTM_ID` | Carregar o GTM (e, por ele, o Meta Pixel no browser). |
| **Meta Conversions API** | `META_PIXEL_ID`, `META_CAPI_TOKEN`, `META_GRAPH_API_VERSION`*, `META_TEST_EVENT_CODE`* | Enviar eventos server-side (`PageView`, `Lead`) à Meta. |
| **YayForms (webhook)** | `YAYFORMS_WEBHOOK_SECRET` | Verificar a assinatura HMAC do webhook antes de subir o lead. |
| **Datacrazy (CRM)** | `DATACRAZY_EMAIL`, `DATACRAZY_PASSWORD`, `DATACRAZY_AUTH_KEY`, `DATACRAZY_API_URL`* | Criar o contato + negócio no CRM no submit do formulário. |

<sub>\* opcionais (têm default no código ou só servem para teste).</sub>

> ⚠️ As variáveis **sem** o prefixo `NEXT_PUBLIC_` são **segredos** e ficam apenas no
> servidor — nunca são expostas ao browser. O `.env.local` está no `.gitignore`.

### 3. Subir o servidor de desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) — a raiz redireciona para
`/lp1`. As outras páginas ficam em `/lp2` e `/lp2-1`.

### Testando o rastreamento de parâmetros

Adicione os parâmetros de tracking à URL para verificar que são capturados e
repassados ao formulário (e, por ele, ao CRM):

```
http://localhost:3000/?utm_source=teste&utm_medium=email&utm_campaign=avaliacao&utm_content=banner&utm_term=evento&sck=123&src=linkedin
```

Os parâmetros são preservados no redirect `/` → `/lp1` e repassados ao YayForms via o
atributo `data-yf-transitive-search-params` (ou, na `/lp2-1`, lidos no client e
enviados no corpo da requisição ao backend).

### Scripts disponíveis

```bash
npm run dev     # servidor de desenvolvimento (Turbopack)
npm run build   # build de produção
npm run start   # serve o build de produção
npm run lint    # ESLint
npm run test    # testes (vitest) — integração CRM e tracking
```

---

## Stack e bibliotecas

| Camada | Escolha | Motivo |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | Exigido pelo desafio. App Router pelo roteamento moderno, Server Components, Route Handlers (usados nas integrações server-side) e deploy nativo na Vercel. |
| **Linguagem** | TypeScript | Segurança de tipos e contratos claros entre componentes e camadas de integração. |
| **Estilização** | Tailwind CSS v4 | Utilitários que mapeiam direto no design system. A v4 configura via CSS (`@theme` no `globals.css`) — os tokens (cores, gradientes, fontes) ficam declarados uma vez, sem `tailwind.config.js` nem valores mágicos espalhados. |
| **Variantes de componente** | `class-variance-authority` + `clsx` + `tailwind-merge` | Padrão `cva` + helper `cn()` para componentes que aceitam `className` sem conflito de classes. |
| **Componentes acessíveis** | Radix UI (`Dialog`, `Accordion`) | Primitivos acessíveis e sem estilo para o drawer do menu mobile / overlays e o accordion do FAQ — acessibilidade (foco, teclado, ARIA) de graça. |
| **Fontes** | `next/font` (Tomato Grotesk local + Space Grotesk) | Self-hosted e otimizadas, sem layout shift. A Tomato Grotesk foi extraída da página real (só publica os pesos 300/400/700/900). |
| **Tracking** | Google Tag Manager + Meta Pixel + Conversions API | GTM centraliza as tags; o evento sai pelo browser (Pixel) **e** pelo servidor (CAPI) com dedupe. Detalhes abaixo. |
| **Formulário** | YayForms (LP1/LP2) + formulário nativo (LP2-1) | Exigido pelo desafio. A variante nativa existe para destravar o tracking avançado (ver abaixo). |
| **CRM** | Datacrazy | Exigido pelo desafio. Recebe o lead + parâmetros no submit. |
| **Testes** | Vitest | Cobre a extração/qualificação dos leads e a orquestração da integração com o CRM (mock de `fetch` e da autenticação — não bate na rede). |
| **Deploy** | Vercel (Hobby) | Integração nativa com Next.js, tier gratuito, e os headers de geolocalização (`x-vercel-ip-*`) usados no Advanced Matching. |

---

## Arquitetura: três landing pages (e por que cada uma existe)

O projeto evoluiu em três etapas, e cada landing page resolveu uma necessidade
específica. Essa evolução também é a história das principais decisões técnicas.

### `/lp1` — reconstrução a partir da página publicada

No início **não havia acesso ao Figma**. Para não perder tempo, busquei pelo nome do
evento (citado na documentação) — *Outlier Experience 2025* — e cheguei à página real
publicada em **[lp3.outlierxp.com.br](https://lp3.outlierxp.com.br/)**. A `/lp1` foi
então reconstruída por **engenharia reversa do HTML/CSS da página publicada**: medindo
estilos computados e geometria (tipografia, espaçamentos, cores, backgrounds, gradientes
dos SVGs) e replicando classe a classe, com fidelidade pixel-perfect no desktop e no
mobile.

### `/lp2` — reconstrução a partir do Figma

Quando o **acesso ao Figma** chegou, implementei a `/lp2` seguindo o design à risca,
lendo o arquivo via MCP (Framelink Figma MCP — REST API do Figma → dados de
layout/estilo) e exportando os assets. É uma landing de cadastro (campanha *Ebulição*,
sorteio de iPhone) com o YayForms embeddado inline no lugar do card de cadastro.

### `/lp2-1` — formulário nativo para destravar o tracking avançado

Eu quis ir além do básico e implementar **rastreamento avançado com correspondência de
dados (Advanced Matching) via Conversions API da Meta** (ver a próxima seção). Para
isso, é preciso ter **controle total sobre o evento de submit do formulário** — capturar
os dados preenchidos e compartilhar o identificador do evento entre browser e servidor.
Com o YayForms isso é impossível: o formulário vive dentro de um **iframe de outro
domínio**, então o submit e os dados ficam inacessíveis à página.

A solução foi criar a `/lp2-1`: uma **variante da `/lp2` com formulário 100% nativo**
(React), seguindo o mesmo visual do Figma, mas onde **nós controlamos o submit** e,
portanto, exatamente quais eventos e quais dados são enviados à Meta. Header, Hero e
Footer são reaproveitados da `/lp2`; só o card do formulário é novo. No backend, as duas
variantes compartilham **a mesma pipeline de integração com o CRM** — muda apenas a
origem dos dados (webhook do YayForms vs. submit nativo).

---

## Tracking avançado: Meta Conversions API + Advanced Matching

Esta é a parte que mais se aprofunda além do requisito. O objetivo é **maximizar a
qualidade do rastreamento de conversões** para a Meta — algo central para uma vaga de
automações, onde a atribuição correta é o que alimenta a otimização de campanhas.

**O problema do Pixel tradicional.** O Meta Pixel roda só no browser. Bloqueadores de
anúncio, restrições de cookies de terceiros (Safari/ITP) e falhas de rede fazem com que
uma parte relevante dos eventos **simplesmente não chegue** à Meta — o que degrada a
atribuição e a otimização das campanhas.

**A solução em duas camadas, com deduplicação:**

1. **Conversions API (server-side).** O evento também é enviado **do servidor** direto
   para a Meta (Route Handler `/api/meta`), contornando bloqueadores e perda de cookies.
   É muito mais resiliente que o Pixel sozinho.
2. **Pixel (browser), via GTM.** O mesmo evento continua saindo pelo navegador, levando
   os cookies do Pixel (`_fbp`/`_fbc`) que ajudam a casar a sessão.
3. **Deduplicação por `event_id`.** Os dois caminhos disparam o **mesmo evento com o
   mesmo `event_id`** → a Meta reconhece que é um só e **não conta em dobro**. Junta-se
   o melhor dos dois: a resiliência do servidor e os sinais do browser.

**Advanced Matching (correspondência avançada).** Junto de cada evento enviamos dados do
usuário — **e-mail, nome, sobrenome, telefone e localização** — para a Meta casar a
conversão com uma pessoa/conta e melhorar drasticamente a correspondência. Tudo é
**normalizado e hasheado em SHA-256** *antes* de sair do servidor (a Meta só recebe o
hash, nunca o dado em claro). A normalização segue as regras da Meta (caixa baixa, sem
acento/pontuação, telefone só com dígitos, nome dividido em primeiro/sobrenome). A
geolocalização (país/estado/cidade) vem dos headers `x-vercel-ip-*` da Vercel.

**Por que a `/lp2-1` foi necessária.** É aqui que o formulário nativo brilha: como
controlamos o submit, conseguimos disparar o evento `Lead` com o **Advanced Matching
completo** (nome/e-mail/telefone do lead) e com o `event_id` **compartilhado** entre
Pixel e CAPI. No embed do YayForms, o `event_id` vive dentro do iframe e os dados
preenchidos não são acessíveis — daí só ser possível o Pixel básico, sem a CAPI própria
com PII. O `PageView` é rastreado nas três páginas; o `Lead` com correspondência completa
é exclusivo da `/lp2-1`.

> **Resiliência:** se a chamada à CAPI falhar, o evento ainda é disparado no browser — o
> tracking nunca quebra a navegação. E sem as credenciais da Meta configuradas, todo o
> envio vira *no-op* gracioso.

---

## Qualificação de leads e lead scoring (LP1)

A LP1 é de um evento que **já aconteceu (2025)**, então o formulário original não existe
mais na página real. Em vez de um formulário genérico, criei um **formulário de
qualificação** cujas perguntas, baseadas no conteúdo da própria LP, geram um **lead score
de 0 a 100** — e o lead **já cai no CRM na etapa (stage) correta** conforme a sua
qualificação. Isso transforma a captura em roteamento comercial automático: define
**quem fala com o lead, em quanto tempo e qual ingresso oferecer**.

**Contexto que orienta o modelo:** é um evento premium, com ingressos que vão do START
(entrada) ao **BACKSTAGE (R$ 20.000)**. Por isso o modelo prioriza **poder de compra** —
intenção alta sem caixa não fecha um ingresso de até R$ 20k.

**Os 4 sinais e seus pesos** (modelo **aditivo**, máx. 100):

| Sinal | De onde vem | Peso | Lógica |
|---|---|---|---|
| **Faturamento mensal** | pergunta declarada | **45** | É o *gate*: define o teto real de compra. |
| **Momento no digital** | pergunta declarada | **25** | Operação consolidada vale mais que "começando agora". |
| **Ingresso clicado** | hidden (CTA de origem) | **18** | Comportamental e garantido — todo CTA leva a um dos 3 ingressos, então 100% dos leads trazem esse dado. É o que o lead *fez*. |
| **Objetivo principal** | pergunta declarada | **12** | Menor peso (mais ruidoso); "Outra" (texto livre) entra com 0 e guarda o texto como inteligência para o comercial. |

**Faixas → ação comercial → etapa no CRM:**

| Faixa | Score | Ação comercial |
|---|---|---|
| 🔥 Super quente | 80–100 | Closer liga em **até 1h**, abordagem 1:1 |
| 🟠 Quente | 60–79 | SDR contata **no mesmo dia** |
| 🟡 Morno | 35–59 | Cadência de e-mail/WhatsApp + remarketing |
| 🔵 Frio | 0–34 | Automação/nutrição pura, sem time comercial |

Como o modelo é **aditivo** (e não multiplicador), o gate de faturamento "segura" o lead
aspiracional: quem clica BACKSTAGE mas não fatura ganha os 18 pts do clique, mas os 7 de
faturamento o mantêm em morno — vira "vale nutrir", não prioridade de closer. O
cruzamento *ingresso clicado × faturamento* ainda gera flags úteis (`upsell` quando o
bolso é maior que o ingresso clicado; `aspiracional` no caso contrário).

No submit, são gravados no Datacrazy tanto o **score/classificação calculados** quanto as
**respostas cruas** (para auditoria e re-pontuação manual), além dos parâmetros de
origem. O modelo completo (pontuação por resposta, exemplos e regras especiais) está em
[`docs/gameficacao-lp1.md`](docs/gameficacao-lp1.md).

> A LP2/LP2-1 usa uma qualificação mais simples e **binária** (pergunta "Já vende
> online?": *Sim* → qualificado; *Ainda não* → desqualificado), roteando para o stage
> correto de um pipeline próprio.

---

## Integração com o CRM (Datacrazy) sem API oficial

O **plano gratuito do Datacrazy não libera integração via API** — só nos planos pagos.
Para cumprir o requisito mesmo assim, fiz **engenharia reversa das requisições do próprio
front-end** do CRM (via DevTools) e reproduzi o fluxo completo de forma server-side:

1. **Autenticação.** A auth do Datacrazy **não é um token estático** — é Firebase
   Identity Toolkit. O client faz sign-in (e-mail/senha → `idToken` que expira em ~1h),
   **cacheia o token em memória** com margem de segurança e o **renova sozinho**; em
   resposta `401`, regenera o token e repete a requisição uma vez.
2. **Dedupe de contatos.** Antes de criar, busca o lead por e-mail (filtrando o e-mail
   exato, já que a busca é fuzzy) para **não duplicar** contatos.
3. **Criação do contato e do negócio.** Cria/atualiza o contato e abre um **negócio no
   stage** correspondente à qualificação (faixa do score na LP1, qualificado/desqualificado
   na LP2).
4. **Campos personalizados.** Preenche os campos adicionais do negócio um a um —
   UTM/SCK/SRC, geolocalização e as respostas do formulário.

Como a API é **não-oficial** (IDs de pipeline/stages/campos capturados via DevTools), há
cuidados extras: **espaçamento entre as requisições** para não martelar o serviço, e o
webhook **responde 200 mesmo em caso de erro**, para o YayForms não reenviar o payload e
acabar duplicando o negócio. Os IDs ficam isolados em arquivos de config por LP — se o
pipeline for recriado no CRM, basta reextrair e atualizar.

> **Segurança:** todas as credenciais (Datacrazy, Meta, webhook) são **segredos
> server-side** (sem `NEXT_PUBLIC_`), os módulos sensíveis usam `import "server-only"`, o
> webhook do YayForms valida a **assinatura HMAC-SHA256** do payload antes de processar, e
> a camada de auth nunca loga o corpo da requisição (que contém a senha).

---

## Dificuldades encontradas e como foram resolvidas

Resumo consolidado dos principais obstáculos e as soluções adotadas:

| Dificuldade | Solução |
|---|---|
| **Sem acesso ao Figma no início** | Identifiquei a página real publicada (`lp3.outlierxp.com.br`) pelo nome do evento e reconstruí a LP1 por engenharia reversa do HTML/CSS, medindo estilos computados para garantir fidelidade pixel-perfect. |
| **Tracking avançado (CAPI + Advanced Matching) exige controle total do submit** | O embed do YayForms (iframe de outro domínio) não permite acessar os dados nem compartilhar o `event_id`. Criei a LP2-1 com formulário nativo, onde controlamos o evento e enviamos o `Lead` com correspondência completa (nome/e-mail/telefone) e dedupe browser ↔ servidor. |
| **Plano free do Datacrazy não tem API** | Engenharia reversa das requisições do front do CRM: auth Firebase com token auto-renovável, dedupe de contatos por e-mail, criação de contato + negócio no stage certo e preenchimento dos campos personalizados — tudo server-side, com espaçamento entre requests e webhook idempotente (200 sempre). |
| **Formulário original da LP1 não existe mais (evento de 2025)** | Criei um formulário de qualificação baseado no conteúdo da LP, com um modelo de lead scoring (0–100) que roteia o lead para a etapa correta do CRM automaticamente. |
| **Repasse de UTM/SCK/SRC sobrevivendo até o submit** | Parâmetros lidos da URL, preservados no redirect `/` → `/lp1` e repassados ao YayForms via `data-yf-transitive-search-params` (ou enviados no corpo da requisição, na LP2-1). |
| **Next.js 16 / React 19 + Tailwind v4 recém-lançados** | Padrões idiomáticos novos (ex.: hooks SSR-safe com `useSyncExternalStore` em vez de `setState` em efeito) e config de Tailwind via CSS-first (`@theme`), sem `tailwind.config.js`. |
