# Lead Scoring LP1 — Design

**Data:** 2026-06-15
**Escopo:** Calcular o `lead_score` (0–100) e a `classificacao` de um lead da LP1 a
partir do payload do webhook do YayForms. **Não** inclui o push pro Datacrazy (próximo
passo — vai consumir o objeto que este módulo produz).

Fonte das regras: `docs/gameficacao-lp1.md`.

---

## Modelo de pontuação (puramente aditivo)

```
lead_score = pontos(faturamento) + pontos(momento) + pontos(ingresso) + pontos(objetivo)
```

Sem lógica de cruzamento (sem aspiracional/upsell, sem mapa faturamento→tier). Cada
sinal vira X pontos pela tabela da doc; soma = total (0–100); o total cai numa faixa.

### Tabelas (espelham a doc §2)

**P1 — Faturamento (máx. 45):** Acima de R$ 200 mil = 45 · R$ 50 a 200 mil = 40 ·
R$ 10 a 50 mil = 29 · Até R$ 10 mil = 16 · Não faturo/começando = 7.

**P2 — Momento (máx. 25):** Operação consolidada = 25 · Vendo, quero escalar = 21 ·
Começar agora = 8 · Não atuo no digital = 4.

**P3 — Ingresso clicado (máx. 18):** BACKSTAGE = 18 · VIP = 13 · START = 7.
(vem de `hiddenFields.ingresso`: `backstage`/`vip`/`start`.)

**P4 — Objetivo (máx. 12):** Conexões com players = 12 · Automação e dados = 10 ·
Tendências de IA = 8 · Começar/funis = 5 · **Outra (texto livre) = 0**.

### Faixas (doc §4)

| Faixa | Score | Tag |
|---|---|---|
| 🔥 super-quente | 80–100 | `lead-quente` |
| 🟠 quente | 60–79 | `lead-quente` |
| 🟡 morno | 35–59 | `lead-morno` |
| 🔵 frio | 0–34 | `lead-frio` |

### Objetivo "Outra"

Se a resposta da P4 não casar com nenhum bucket conhecido → trata como "Outra":
**0 pontos** + guarda o texto cru em `objetivo_outro`. (Sem flags de revisão nesta
versão — simplificação aprovada.)

---

## Arquitetura (unidades puras e testáveis)

1. **`src/config/lp1/leadScore.ts`** — dados: buckets P1/P2/P3/P4 (texto canônico →
   pontos) e faixas. Texto canônico = exatamente as opções da doc.

2. **`src/lib/leadScore/extract.ts`** — `payload YayForms → Lp1Lead`. Casa as
   perguntas por `fieldTitle`; lê `content` (array → 1º item, ou string); pega
   `hiddenFields.ingresso`, `tracking.utm_*`, `hiddenFields.sck`/`src`, e
   nome/email/telefone. Saída: respostas cruas + identificação.

3. **`src/lib/leadScore/score.ts`** — `Lp1Lead → resultado`. Normaliza texto
   (lowercase, sem acento, espaços colapsados) e casa **exato** contra os buckets.
   Soma → `lead_score`; deriva `classificacao` (faixa + tag). P1/P2 sem match → 0 +
   `console.warn` (pega drift do form). P4 sem match → "Outra" (0 + `objetivo_outro`).

### Formato do payload (confirmado por submissão real)

- `payload.response.answers[<fieldId>]` = `{ fieldTitle, content }`. `content` é
  **array** em campos de escolha (`["R$ 10 mil a R$ 50 mil/mês"]`) e **string** em
  texto (nome/email/telefone). Perguntas pontuadas identificadas pelo `fieldTitle`:
  "Qual seu faturamento médio mensal hoje?", "Em que momento você está no digital
  hoje?", "O que mais te motiva a ir ao Outlier Experience?".
- `payload.response.hiddenFields` = `{ sck, src, ingresso }`.
- `payload.response.tracking` = `{ utm_source, utm_medium, utm_campaign, utm_content, utm_term }`.

### Resultado (consumido depois pelo Datacrazy)

`{ nome, email, telefone, faturamento_mensal, momento_digital, objetivo,
objetivo_outro, ingresso_clicado, lead_score, classificacao, faixa, utm_*, sck, src }`
— respostas cruas **+** score (a doc §9 pede ambos, pra auditoria).

---

## Testes (vitest — aprovado instalar)

- Os 5 exemplos da doc §7 (só número + faixa; o texto de "ação" é ignorado):
  A=100 🔥 · B=84 🔥 · C=87 🔥 · D=38 🟡 · E=88 🔥.
- Bordas: objetivo "Outra" (0 + `objetivo_outro` preenchido); opção desconhecida em
  P1/P2 (0 + warn); `content` como string vs array.
- Extração: o payload real de exemplo → objeto `Lp1Lead` esperado.
