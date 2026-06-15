# Lead Score — LP1 (Outlier Experience 2025)

Modelo de **pontuação e qualificação de leads** do formulário de captura da LP1.
O objetivo é, no submit, calcular um score de **0 a 100** que classifica o lead e
direciona a ação comercial (quem fala, em quanto tempo e qual ingresso oferecer).

> Contexto: evento premium de marketing digital da Ticto, com ingressos que vão do
> **START** (entrada) ao **BACKSTAGE (R$ 20.000)**. Por isso o modelo prioriza
> **poder de compra** acima de tudo — não adianta intenção alta sem caixa.

---

## 1. Visão geral

O score combina **4 sinais**. A lógica de cada peso:

- **Faturamento é o _gate_** (maior peso) — define o poder de compra real, o teto
  de qualquer lead num evento de ingresso de até R$ 20k.
- **Ingresso clicado é comportamental e garantido** — como **todo CTA leva a um dos
  3 ingressos**, 100% dos leads chegam com esse dado. É o que o lead **fez**, não o
  que ele diz.
- **Momento e Objetivo são declarados** — o lead se autodescreve; úteis, mas mais
  ruidosos, por isso pesam menos.

| Sinal | Pergunta no form | Tipo | Peso |
|---|---|---|---|
| 1. Faturamento mensal | "Qual seu faturamento médio mensal hoje?" | declarado (gate) | **45** |
| 2. Momento no digital | "Em que momento você está no digital hoje?" | declarado | **25** |
| 3. Ingresso clicado | (hidden — CTA de origem) | comportamental (garantido) | **18** |
| 4. Objetivo principal | "O que mais te motiva a ir ao Outlier Experience?" | declarado | **12** |

**Total máximo: 100 pontos.**

---

## 2. Pontuação por resposta

### Pergunta 1 — Faturamento mensal (máx. 45)

| Resposta | Pontos |
|---|---|
| Acima de R$ 200 mil/mês | 45 |
| R$ 50 mil a R$ 200 mil/mês | 40 |
| R$ 10 mil a R$ 50 mil/mês | 29 |
| Até R$ 10 mil/mês | 16 |
| Ainda não faturo / estou começando | 7 |

### Pergunta 2 — Momento no digital (máx. 25)

| Resposta | Pontos |
|---|---|
| Já tenho operação consolidada (quero networking/inovação) | 25 |
| Já vendo, mas quero estruturar/escalar | 21 |
| Quero começar agora no digital | 8 |
| Não atuo no digital (outra área/empresa) | 4 |

### Pergunta 3 — Ingresso clicado (máx. 18)

Capturado pelo CTA que o lead clicou para abrir o formulário.

| Clicou em | Pontos |
|---|---|
| BACKSTAGE | 18 |
| VIP | 13 |
| START | 7 |

### Pergunta 4 — Objetivo principal (máx. 12)

| Resposta | Pontos |
|---|---|
| Fazer conexões com grandes players do mercado | 12 |
| Aumentar vendas com automação e dados | 10 |
| Acompanhar tendências de IA e inovação | 8 |
| Aprender a começar / montar meus funis | 5 |
| **Outra (texto livre)** | **0** |

---

## 3. Tratamento da opção "Outra" (Pergunta 4)

Quando o lead escolhe **"Outra"** e digita livremente, o objetivo entra com
**0 ponto no cálculo automático** — não dá pra mapear texto livre contra buckets
fixos. Três pontos importantes:

1. **Não afunda lead bom.** Objetivo é o menor peso (12). Um lead realmente
   qualificado fecha 🔥 mesmo zerando aqui: os outros 3 sinais somam até 88
   (45 + 25 + 18). Ex.: R$ 200k+ consolidado clicando BACKSTAGE + "Outra" = **88 → 🔥**.
   O design protege isso de propósito.
2. **O texto vira inteligência.** A resposta livre é salva no CRM (`objetivo_outro`)
   e é ouro pro comercial — às vezes revela uma dor específica que nenhum bucket
   capturava.
3. **Flag de revisão.** Marcar `objetivo-revisar` quando vier "Outra", para um humano
   ler o texto e, se valer, **re-pontuar manualmente** (ex.: o texto deixa claro que
   é networking → atribui 12 na mão).

---

## 4. Faixas de classificação

Soma dos 4 sinais (escala 0–100):

| Faixa | Score | Tag no CRM | Ingresso-alvo | Ação comercial |
|---|---|---|---|---|
| 🔥 **Super quente** | 80–100 | `lead-quente` | BACKSTAGE / VIP | Closer liga em **até 1h**, abordagem 1:1 |
| 🟠 **Quente** | 60–79 | `lead-quente` | VIP / START premium | SDR contata **no mesmo dia** |
| 🟡 **Morno** | 35–59 | `lead-morno` | START | Cadência de e-mail/WhatsApp + remarketing |
| 🔵 **Frio** | 0–34 | `lead-frio` | START (nutrir) | Automação/nutrição pura, sem time comercial |

---

## 5. Cruzamento ingresso × faturamento

Como **todo lead traz o ingresso clicado**, esse cruzamento é a **leitura principal**
que o comercial recebe sobre qualquer lead:

| Clicou vs. fatura | Leitura | Ação | Tag |
|---|---|---|---|
| **Alinhado** (R$ 200k+ → BACKSTAGE) | Pronto, sabe o que quer | Fecha no tier clicado | — |
| **Ingresso > bolso** (não fatura → BACKSTAGE) | Aspiracional, sem caixa | Nutrir / validar orçamento — não é 🔥 real | `aspiracional` |
| **Ingresso < bolso** (R$ 200k+ → START) | Subdimensionou | **Upsell** para VIP/BACKSTAGE | `upsell` |

> **O faturamento é o teto de realidade.** Quem clica BACKSTAGE mas não fatura ganha
> os 18 pts do clique, mas os 7 de faturamento o seguram em morno — vira "vale
> nutrir", não prioridade de closer. O modelo é **aditivo** (não multiplicador)
> justamente para que o gate de faturamento segure o aspiracional.

---

## 6. Roteamento

- **Faixa do score** → define **prioridade e SLA** (quem fala e em quanto tempo).
- **Ingresso clicado** → define **qual ingresso o comercial abre** na conversa
  (sobrepõe a sugestão da faixa).

---

## 7. Exemplos

| Lead | Faturamento | Momento | Ingresso | Objetivo | Score | Faixa / Ação |
|---|---|---|---|---|---|---|
| A | R$ 200k+ (45) | Consolidado (25) | BACKSTAGE (18) | Networking (12) | **100** | 🔥 fecha BACKSTAGE |
| B | R$ 50–200k (40) | Escalar (21) | VIP (13) | Automação (10) | **84** | 🔥 fecha VIP |
| C | R$ 200k+ (45) | Consolidado (25) | START (7) | Automação (10) | **87** | 🔥 **upsell** START → VIP/BACK |
| D | Não fatura (7) | Começar (8) | BACKSTAGE (18) | Funis (5) | **38** | 🟡 aspiracional, nutrir/validar |
| E | R$ 200k+ (45) | Consolidado (25) | BACKSTAGE (18) | **Outra (0)** | **88** | 🔥 fecha BACKSTAGE + ler texto livre |

- **C** é o ouro do cruzamento: score altíssimo clicando no ingresso barato → o
  comercial sobe ele.
- **D** parece quente pelo clique, mas o gate de faturamento o mantém honesto.
- **E** é o caso da opção "Outra": zerou o objetivo, mas segue 🔥 porque os sinais
  que importam estão todos altos.

---

## 8. Regras especiais (flags)

Viram **tags/tarefas**, não etapas do funil:

- **`objetivo-revisar`** — objetivo = "Outra": 0 no automático + texto guardado como
  intel + revisão humana opcional.
- **`revisar-manual`** — contradição: faturamento ≥ R$ 50k **e** momento = "começar
  agora" (provável erro de preenchimento).
- **`aspiracional`** — ingresso clicado muito acima do faturamento → nunca tratar como
  🔥 só pelo clique; o gate de faturamento decide.
- **`upsell`** — ingresso clicado abaixo do que o faturamento comporta.

---

## 9. Campos enviados ao CRM (Datacrazy)

No submit, o formulário calcula o score e envia ao Datacrazy:

| Campo | Origem | Uso |
|---|---|---|
| `nome`, `email`, `telefone` | form | identificação |
| `faturamento_mensal` | form (P1) | score + segmentação |
| `momento_digital` | form (P2) | score |
| `objetivo` | form (P4) | score |
| `objetivo_outro` | form (P4, texto livre) | intel / flag |
| `ingresso_clicado` | hidden (CTA: backstage/vip/start) | score + qual tier ofertar |
| `lead_score` | **calculado no submit** | roteamento |
| `classificacao` | **calculado** (faixa) | tag/visão |
| `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` | hidden | origem |
| `sck`, `src` | hidden | origem |

> Recomendação: **enviar sempre as respostas cruas** (além do score já calculado),
> para permitir auditoria e re-pontuação manual no CRM.

---

## 10. Resumo do fluxo

```
URL com params → LP1 captura UTM/SCK/SRC → lead clica CTA do ingresso (define tier)
   → abre YayForms (com hidden: ingresso_clicado + UTMs)
   → submit: calcula lead_score + classificacao
   → Datacrazy recebe lead + campos + score
   → cai em "Novo lead" → automação roteia pela faixa
   → time trabalha por prioridade; ingresso_clicado + cruzamento guiam a oferta
```
