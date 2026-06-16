# Lead Scoring LP1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A partir do payload do webhook do YayForms (LP1), calcular `lead_score` (0–100) e `classificacao`, e produzir um objeto de lead normalizado (respostas cruas + score) pronto pra ser consumido pelo push ao Datacrazy.

**Architecture:** Três unidades puras e testáveis: (1) tabelas de pontos/faixas em `config/lp1`, (2) extração `payload → Lp1Lead`, (3) pontuação `Lp1Lead → resultado`. Modelo puramente aditivo (soma dos 4 sinais). Sem lógica de cruzamento.

**Tech Stack:** TypeScript, Next.js 16 (alias `@/*` → `src/*`), vitest (a ser instalado) para testes unitários.

---

## File Structure

- **Create** `src/config/lp1/leadScore.ts` — tabelas (buckets P1/P2/P3/P4 → pontos, faixas). Dados, sem lógica.
- **Create** `src/lib/leadScore/types.ts` — tipos compartilhados (`Lp1Lead`, `LeadScoreResult`, `Faixa`, payload).
- **Create** `src/lib/leadScore/extract.ts` — `extractLp1Lead(payload) → Lp1Lead`.
- **Create** `src/lib/leadScore/score.ts` — `scoreLp1Lead(lead) → LeadScoreResult`.
- **Create** `src/lib/leadScore/index.ts` — barrel: re-exporta `extract`, `score`, `types`.
- **Create** os `*.test.ts` ao lado de cada módulo.
- **Modify** `package.json` — devDep `vitest` + script `test`.
- **Create** `vitest.config.ts` — config mínima.

`Lp1Lead` (saída da extração / entrada da pontuação):

```typescript
export interface Lp1Lead {
  nome: string;
  email: string;
  telefone: string;
  faturamentoMensal: string | null; // texto cru da P1 (ou null se ausente)
  momentoDigital: string | null;    // texto cru da P2
  objetivo: string | null;          // texto cru da P4
  ingressoClicado: "backstage" | "vip" | "start" | null; // hiddenFields.ingresso
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  sck: string | null;
  src: string | null;
}
```

`LeadScoreResult` (saída da pontuação):

```typescript
export type Faixa = "super-quente" | "quente" | "morno" | "frio";

export interface LeadScoreResult {
  leadScore: number;                 // 0–100
  faixa: Faixa;
  classificacao: string;             // tag CRM: lead-quente | lead-morno | lead-frio
  objetivoOutro: string | null;      // texto cru da P4 quando não casa nenhum bucket
  breakdown: {                       // pontos por sinal (auditoria)
    faturamento: number;
    momento: number;
    ingresso: number;
    objetivo: number;
  };
}
```

---

## Task 1: Setup do vitest

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`

- [ ] **Step 1: Instalar vitest**

Run: `npm install -D vitest`
Expected: vitest aparece em devDependencies, sem erro.

- [ ] **Step 2: Adicionar script de teste**

Em `package.json`, dentro de `"scripts"`, adicionar a linha `test`:

```json
    "lint": "eslint",
    "test": "vitest run"
```

- [ ] **Step 3: Criar `vitest.config.ts` com o alias `@`**

```typescript
import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
```

- [ ] **Step 4: Smoke test do runner**

Run: `npx vitest run --reporter=dot` (sem testes ainda)
Expected: "No test files found" — confirma que o runner roda sem erro de config.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json vitest.config.ts
git commit -m "adiciona vitest pros testes do lead scoring"
```

---

## Task 2: Tabelas de pontuação (config)

**Files:**
- Create: `src/config/lp1/leadScore.ts`
- Test: `src/config/lp1/leadScore.test.ts`

- [ ] **Step 1: Escrever o teste das tabelas**

`src/config/lp1/leadScore.test.ts`:

```typescript
import { describe, it, expect } from "vitest";
import {
  FATURAMENTO_PONTOS,
  MOMENTO_PONTOS,
  INGRESSO_PONTOS,
  OBJETIVO_PONTOS,
  FAIXAS,
} from "./leadScore";

describe("tabelas de pontuação LP1", () => {
  it("faturamento bate com a doc (máx 45)", () => {
    expect(FATURAMENTO_PONTOS["Acima de R$ 200 mil/mês"]).toBe(45);
    expect(FATURAMENTO_PONTOS["R$ 50 mil a R$ 200 mil/mês"]).toBe(40);
    expect(FATURAMENTO_PONTOS["R$ 10 mil a R$ 50 mil/mês"]).toBe(29);
    expect(FATURAMENTO_PONTOS["Até R$ 10 mil/mês"]).toBe(16);
    expect(FATURAMENTO_PONTOS["Ainda não faturo / estou começando"]).toBe(7);
  });

  it("ingresso bate com a doc (máx 18)", () => {
    expect(INGRESSO_PONTOS.backstage).toBe(18);
    expect(INGRESSO_PONTOS.vip).toBe(13);
    expect(INGRESSO_PONTOS.start).toBe(7);
  });

  it("faixas cobrem 0–100 sem buraco", () => {
    const faixa = (n: number) => FAIXAS.find((f) => n >= f.min && n <= f.max);
    expect(faixa(100)?.faixa).toBe("super-quente");
    expect(faixa(80)?.faixa).toBe("super-quente");
    expect(faixa(79)?.faixa).toBe("quente");
    expect(faixa(60)?.faixa).toBe("quente");
    expect(faixa(59)?.faixa).toBe("morno");
    expect(faixa(35)?.faixa).toBe("morno");
    expect(faixa(34)?.faixa).toBe("frio");
    expect(faixa(0)?.faixa).toBe("frio");
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx vitest run src/config/lp1/leadScore.test.ts`
Expected: FAIL — "Cannot find module './leadScore'".

- [ ] **Step 3: Criar `src/config/lp1/leadScore.ts`**

```typescript
/**
 * Tabelas de pontuação do lead scoring da LP1 (Outlier Experience).
 * Fonte: docs/gameficacao-lp1.md (§2 pontos por resposta, §4 faixas).
 *
 * As chaves de texto são EXATAMENTE as opções do formulário no YayForms
 * (confirmado contra submissão real). O casamento da resposta crua contra estas
 * chaves é feito por texto normalizado em score.ts — aqui ficam só os dados.
 */
import type { Faixa } from "@/lib/leadScore/types";

/** P1 — Faturamento mensal (máx. 45). */
export const FATURAMENTO_PONTOS: Record<string, number> = {
  "Acima de R$ 200 mil/mês": 45,
  "R$ 50 mil a R$ 200 mil/mês": 40,
  "R$ 10 mil a R$ 50 mil/mês": 29,
  "Até R$ 10 mil/mês": 16,
  "Ainda não faturo / estou começando": 7,
};

/** P2 — Momento no digital (máx. 25). */
export const MOMENTO_PONTOS: Record<string, number> = {
  "Já tenho operação consolidada (quero networking/inovação)": 25,
  "Já vendo, mas quero estruturar/escalar": 21,
  "Quero começar agora no digital": 8,
  "Não atuo no digital (outra área/empresa)": 4,
};

/** P3 — Ingresso clicado (máx. 18). Chave = hiddenFields.ingresso. */
export const INGRESSO_PONTOS: Record<"backstage" | "vip" | "start", number> = {
  backstage: 18,
  vip: 13,
  start: 7,
};

/** P4 — Objetivo principal (máx. 12). "Outra" não está aqui = 0 pontos. */
export const OBJETIVO_PONTOS: Record<string, number> = {
  "Fazer conexões com grandes players do mercado": 12,
  "Aumentar vendas com automação e dados": 10,
  "Acompanhar tendências de IA e inovação": 8,
  "Aprender a começar / montar meus funis": 5,
};

/** Faixas de classificação (doc §4). Intervalos fechados, cobrem 0–100. */
export const FAIXAS: ReadonlyArray<{
  faixa: Faixa;
  min: number;
  max: number;
  tag: string;
}> = [
  { faixa: "super-quente", min: 80, max: 100, tag: "lead-quente" },
  { faixa: "quente", min: 60, max: 79, tag: "lead-quente" },
  { faixa: "morno", min: 35, max: 59, tag: "lead-morno" },
  { faixa: "frio", min: 0, max: 34, tag: "lead-frio" },
];
```

NOTA: este arquivo importa o tipo `Faixa` de `@/lib/leadScore/types`, criado na Task 3. Se executar as tasks em ordem, criar o `types.ts` da Task 3 antes de rodar o teste do Step 4. (As tasks 2 e 3 são acopladas pelo tipo; ok criar `types.ts` primeiro.)

- [ ] **Step 4: Criar o `types.ts` (mínimo pro import) e rodar o teste**

Criar `src/lib/leadScore/types.ts` com pelo menos:

```typescript
export type Faixa = "super-quente" | "quente" | "morno" | "frio";
```

(O restante de `types.ts` é completado na Task 3.)

Run: `npx vitest run src/config/lp1/leadScore.test.ts`
Expected: PASS (3 testes).

- [ ] **Step 5: Commit**

```bash
git add src/config/lp1/leadScore.ts src/config/lp1/leadScore.test.ts src/lib/leadScore/types.ts
git commit -m "tabelas de pontuação do lead scoring da lp1"
```

---

## Task 3: Tipos compartilhados

**Files:**
- Modify: `src/lib/leadScore/types.ts` (criado na Task 2)

- [ ] **Step 1: Completar `src/lib/leadScore/types.ts`**

```typescript
/** Categorias de ingresso (hiddenFields.ingresso). */
export type Ingresso = "backstage" | "vip" | "start";

/** Faixa de classificação do score. */
export type Faixa = "super-quente" | "quente" | "morno" | "frio";

/** Lead normalizado extraído do payload do YayForms (entrada da pontuação). */
export interface Lp1Lead {
  nome: string;
  email: string;
  telefone: string;
  faturamentoMensal: string | null;
  momentoDigital: string | null;
  objetivo: string | null;
  ingressoClicado: Ingresso | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  sck: string | null;
  src: string | null;
}

/** Resultado da pontuação. */
export interface LeadScoreResult {
  leadScore: number;
  faixa: Faixa;
  classificacao: string;
  objetivoOutro: string | null;
  breakdown: {
    faturamento: number;
    momento: number;
    ingresso: number;
    objetivo: number;
  };
}

/** Forma (parcial) do payload do webhook do YayForms que nos interessa. */
export interface YayFormsAnswer {
  fieldTitle: string;
  content: string | string[] | null;
}

export interface YayFormsResponse {
  hiddenFields?: Record<string, string> | null;
  tracking?: Record<string, string> | null;
  answers?: Record<string, YayFormsAnswer> | null;
}

export interface YayFormsPayload {
  response?: YayFormsResponse | null;
}
```

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit`
Expected: sem erros.

- [ ] **Step 3: Commit**

```bash
git add src/lib/leadScore/types.ts
git commit -m "tipos do lead scoring (lead, resultado, payload yayforms)"
```

---

## Task 4: Extração `payload → Lp1Lead`

**Files:**
- Create: `src/lib/leadScore/extract.ts`
- Test: `src/lib/leadScore/extract.test.ts`

- [ ] **Step 1: Escrever o teste da extração**

`src/lib/leadScore/extract.test.ts` (usa um payload reduzido fiel ao real):

```typescript
import { describe, it, expect } from "vitest";
import { extractLp1Lead } from "./extract";
import type { YayFormsPayload } from "./types";

const payload: YayFormsPayload = {
  response: {
    hiddenFields: { sck: "sck", src: "src", ingresso: "vip" },
    tracking: {
      utm_source: "source",
      utm_medium: "medium",
      utm_campaign: "campaign",
      utm_content: "content",
      utm_term: "term",
    },
    answers: {
      a1: { fieldTitle: "Qual seu nome?", content: "felip" },
      a2: { fieldTitle: "Qual seu melhor e-mail?", content: "fefd@fds.com" },
      a3: { fieldTitle: "Qual seu telefone?", content: "+5551995567237" },
      a4: {
        fieldTitle: "Qual seu faturamento médio mensal hoje?",
        content: ["R$ 10 mil a R$ 50 mil/mês"],
      },
      a5: {
        fieldTitle: "Em que momento você está no digital hoje?",
        content: ["Quero começar agora no digital"],
      },
      a6: {
        fieldTitle: "O que mais te motiva a ir ao Outlier Experience?",
        content: ["Aumentar vendas com automação e dados"],
      },
    },
  },
};

describe("extractLp1Lead", () => {
  it("extrai identificação, respostas, ingresso e tracking", () => {
    const lead = extractLp1Lead(payload);
    expect(lead.nome).toBe("felip");
    expect(lead.email).toBe("fefd@fds.com");
    expect(lead.telefone).toBe("+5551995567237");
    expect(lead.faturamentoMensal).toBe("R$ 10 mil a R$ 50 mil/mês");
    expect(lead.momentoDigital).toBe("Quero começar agora no digital");
    expect(lead.objetivo).toBe("Aumentar vendas com automação e dados");
    expect(lead.ingressoClicado).toBe("vip");
    expect(lead.utmSource).toBe("source");
    expect(lead.sck).toBe("sck");
    expect(lead.src).toBe("src");
  });

  it("é tolerante a payload vazio/ausente", () => {
    const lead = extractLp1Lead({});
    expect(lead.nome).toBe("");
    expect(lead.faturamentoMensal).toBeNull();
    expect(lead.ingressoClicado).toBeNull();
    expect(lead.utmSource).toBeNull();
  });

  it("aceita content como string ou array", () => {
    const lead = extractLp1Lead({
      response: {
        answers: {
          x: {
            fieldTitle: "Qual seu faturamento médio mensal hoje?",
            content: "Acima de R$ 200 mil/mês",
          },
        },
      },
    });
    expect(lead.faturamentoMensal).toBe("Acima de R$ 200 mil/mês");
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx vitest run src/lib/leadScore/extract.test.ts`
Expected: FAIL — "Cannot find module './extract'".

- [ ] **Step 3: Implementar `src/lib/leadScore/extract.ts`**

```typescript
/**
 * Extração do lead a partir do payload do webhook do YayForms (LP1).
 * Identifica as perguntas pontuadas pelo `fieldTitle` e normaliza os campos
 * num `Lp1Lead`. NÃO pontua — isso é responsabilidade do score.ts.
 */
import type {
  Ingresso,
  Lp1Lead,
  YayFormsAnswer,
  YayFormsPayload,
} from "./types";

/** Normaliza título de pergunta pra comparação tolerante (sem acento/caixa/espaço). */
function normTitle(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** `content` pode vir como string (texto) ou array (escolha). Retorna o 1º valor. */
function firstContent(content: YayFormsAnswer["content"]): string | null {
  if (Array.isArray(content)) return content[0] ?? null;
  if (typeof content === "string") return content;
  return null;
}

/** Acha a resposta cujo título normalizado contém TODOS os termos dados. */
function findByTitle(
  answers: Record<string, YayFormsAnswer>,
  ...terms: string[]
): string | null {
  const wanted = terms.map(normTitle);
  for (const a of Object.values(answers)) {
    const t = normTitle(a.fieldTitle ?? "");
    if (wanted.every((w) => t.includes(w))) return firstContent(a.content);
  }
  return null;
}

function parseIngresso(value: string | undefined): Ingresso | null {
  const v = (value ?? "").toLowerCase().trim();
  return v === "backstage" || v === "vip" || v === "start" ? v : null;
}

export function extractLp1Lead(payload: YayFormsPayload): Lp1Lead {
  const res = payload.response ?? {};
  const answers = res.answers ?? {};
  const hidden = res.hiddenFields ?? {};
  const tracking = res.tracking ?? {};

  return {
    nome: findByTitle(answers, "qual seu nome") ?? "",
    email: findByTitle(answers, "e-mail") ?? "",
    telefone: findByTitle(answers, "telefone") ?? "",
    faturamentoMensal: findByTitle(answers, "faturamento"),
    momentoDigital: findByTitle(answers, "momento", "digital"),
    objetivo: findByTitle(answers, "motiva"),
    ingressoClicado: parseIngresso(hidden.ingresso),
    utmSource: tracking.utm_source ?? null,
    utmMedium: tracking.utm_medium ?? null,
    utmCampaign: tracking.utm_campaign ?? null,
    utmContent: tracking.utm_content ?? null,
    utmTerm: tracking.utm_term ?? null,
    sck: hidden.sck ?? null,
    src: hidden.src ?? null,
  };
}
```

- [ ] **Step 4: Rodar e ver passar**

Run: `npx vitest run src/lib/leadScore/extract.test.ts`
Expected: PASS (3 testes).

- [ ] **Step 5: Commit**

```bash
git add src/lib/leadScore/extract.ts src/lib/leadScore/extract.test.ts
git commit -m "extrai o lead do payload do yayforms (lp1)"
```

---

## Task 5: Pontuação `Lp1Lead → LeadScoreResult`

**Files:**
- Create: `src/lib/leadScore/score.ts`
- Test: `src/lib/leadScore/score.test.ts`

- [ ] **Step 1: Escrever o teste da pontuação (os 5 exemplos da doc + bordas)**

`src/lib/leadScore/score.test.ts`:

```typescript
import { describe, it, expect } from "vitest";
import { scoreLp1Lead } from "./score";
import type { Lp1Lead } from "./types";

function lead(partial: Partial<Lp1Lead>): Lp1Lead {
  return {
    nome: "x",
    email: "x@x.com",
    telefone: "1",
    faturamentoMensal: null,
    momentoDigital: null,
    objetivo: null,
    ingressoClicado: null,
    utmSource: null,
    utmMedium: null,
    utmCampaign: null,
    utmContent: null,
    utmTerm: null,
    sck: null,
    src: null,
    ...partial,
  };
}

describe("scoreLp1Lead — exemplos da doc §7", () => {
  it("A = 100 super-quente", () => {
    const r = scoreLp1Lead(
      lead({
        faturamentoMensal: "Acima de R$ 200 mil/mês",
        momentoDigital: "Já tenho operação consolidada (quero networking/inovação)",
        ingressoClicado: "backstage",
        objetivo: "Fazer conexões com grandes players do mercado",
      }),
    );
    expect(r.leadScore).toBe(100);
    expect(r.faixa).toBe("super-quente");
    expect(r.classificacao).toBe("lead-quente");
  });

  it("B = 84 super-quente", () => {
    const r = scoreLp1Lead(
      lead({
        faturamentoMensal: "R$ 50 mil a R$ 200 mil/mês",
        momentoDigital: "Já vendo, mas quero estruturar/escalar",
        ingressoClicado: "vip",
        objetivo: "Aumentar vendas com automação e dados",
      }),
    );
    expect(r.leadScore).toBe(84);
    expect(r.faixa).toBe("super-quente");
  });

  it("C = 87 super-quente (200k+ clicando START)", () => {
    const r = scoreLp1Lead(
      lead({
        faturamentoMensal: "Acima de R$ 200 mil/mês",
        momentoDigital: "Já tenho operação consolidada (quero networking/inovação)",
        ingressoClicado: "start",
        objetivo: "Aumentar vendas com automação e dados",
      }),
    );
    expect(r.leadScore).toBe(87);
  });

  it("D = 38 morno", () => {
    const r = scoreLp1Lead(
      lead({
        faturamentoMensal: "Ainda não faturo / estou começando",
        momentoDigital: "Quero começar agora no digital",
        ingressoClicado: "backstage",
        objetivo: "Aprender a começar / montar meus funis",
      }),
    );
    expect(r.leadScore).toBe(38);
    expect(r.faixa).toBe("morno");
    expect(r.classificacao).toBe("lead-morno");
  });

  it("E = 88 super-quente com objetivo Outra (texto livre = 0)", () => {
    const r = scoreLp1Lead(
      lead({
        faturamentoMensal: "Acima de R$ 200 mil/mês",
        momentoDigital: "Já tenho operação consolidada (quero networking/inovação)",
        ingressoClicado: "backstage",
        objetivo: "quero conhecer o palestrante tal", // não casa nenhum bucket
      }),
    );
    expect(r.leadScore).toBe(88);
    expect(r.breakdown.objetivo).toBe(0);
    expect(r.objetivoOutro).toBe("quero conhecer o palestrante tal");
  });
});

describe("scoreLp1Lead — bordas", () => {
  it("casa mesmo com acento/caixa diferentes", () => {
    const r = scoreLp1Lead(
      lead({ faturamentoMensal: "  acima de r$ 200 MIL/mês  " }),
    );
    expect(r.breakdown.faturamento).toBe(45);
  });

  it("respostas ausentes = 0 e faixa frio", () => {
    const r = scoreLp1Lead(lead({}));
    expect(r.leadScore).toBe(0);
    expect(r.faixa).toBe("frio");
    expect(r.classificacao).toBe("lead-frio");
    expect(r.objetivoOutro).toBeNull();
  });

  it("objetivo nulo não vira objetivoOutro", () => {
    const r = scoreLp1Lead(lead({ objetivo: null }));
    expect(r.objetivoOutro).toBeNull();
    expect(r.breakdown.objetivo).toBe(0);
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx vitest run src/lib/leadScore/score.test.ts`
Expected: FAIL — "Cannot find module './score'".

- [ ] **Step 3: Implementar `src/lib/leadScore/score.ts`**

```typescript
/**
 * Pontuação do lead da LP1 (modelo puramente aditivo).
 * lead_score = faturamento + momento + ingresso + objetivo  (0–100).
 * Fonte das regras: docs/gameficacao-lp1.md.
 */
import {
  FATURAMENTO_PONTOS,
  MOMENTO_PONTOS,
  INGRESSO_PONTOS,
  OBJETIVO_PONTOS,
  FAIXAS,
} from "@/config/lp1/leadScore";
import type { Faixa, Lp1Lead, LeadScoreResult } from "./types";

/** Normaliza texto de resposta pra casar com as chaves das tabelas. */
function norm(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Casa a resposta crua contra a tabela (chaves normalizadas). */
function pointsFor(
  raw: string | null,
  table: Record<string, number>,
  label: string,
): { points: number; matched: boolean } {
  if (!raw) return { points: 0, matched: false };
  const target = norm(raw);
  for (const [key, value] of Object.entries(table)) {
    if (norm(key) === target) return { points: value, matched: true };
  }
  if (process.env.NODE_ENV !== "production") {
    console.warn(`[leadScore] opção desconhecida em ${label}: ${JSON.stringify(raw)}`);
  }
  return { points: 0, matched: false };
}

function classify(score: number): { faixa: Faixa; tag: string } {
  const f = FAIXAS.find((x) => score >= x.min && score <= x.max) ?? FAIXAS[FAIXAS.length - 1];
  return { faixa: f.faixa, tag: f.tag };
}

export function scoreLp1Lead(lead: Lp1Lead): LeadScoreResult {
  const faturamento = pointsFor(lead.faturamentoMensal, FATURAMENTO_PONTOS, "faturamento").points;
  const momento = pointsFor(lead.momentoDigital, MOMENTO_PONTOS, "momento").points;
  const ingresso = lead.ingressoClicado ? INGRESSO_PONTOS[lead.ingressoClicado] : 0;

  // P4: se não casa nenhum bucket E veio texto, é "Outra" (0 pts + guarda o texto).
  const objMatch = pointsFor(lead.objetivo, OBJETIVO_PONTOS, "objetivo");
  const objetivo = objMatch.points;
  const objetivoOutro = lead.objetivo && !objMatch.matched ? lead.objetivo : null;

  const leadScore = faturamento + momento + ingresso + objetivo;
  const { faixa, tag } = classify(leadScore);

  return {
    leadScore,
    faixa,
    classificacao: tag,
    objetivoOutro,
    breakdown: { faturamento, momento, ingresso, objetivo },
  };
}
```

- [ ] **Step 4: Rodar e ver passar**

Run: `npx vitest run src/lib/leadScore/score.test.ts`
Expected: PASS (8 testes — 5 exemplos + 3 bordas).

- [ ] **Step 5: Commit**

```bash
git add src/lib/leadScore/score.ts src/lib/leadScore/score.test.ts
git commit -m "calcula o lead_score e a classificacao da lp1"
```

---

## Task 6: Barrel + integração ponta a ponta

**Files:**
- Create: `src/lib/leadScore/index.ts`
- Test: `src/lib/leadScore/index.test.ts`

- [ ] **Step 1: Escrever o teste de integração (payload real → score)**

`src/lib/leadScore/index.test.ts` (usa o payload real da submissão: vip + R$10–50k + começar agora + automação):

```typescript
import { describe, it, expect } from "vitest";
import { extractLp1Lead, scoreLp1Lead } from "./index";
import type { YayFormsPayload } from "./index";

const realPayload: YayFormsPayload = {
  response: {
    hiddenFields: { sck: "sck", src: "src", ingresso: "vip" },
    tracking: {
      utm_source: "source",
      utm_medium: "medium",
      utm_campaign: "campaign",
      utm_content: "content",
      utm_term: "term",
    },
    answers: {
      n: { fieldTitle: "Qual seu nome?", content: "felip" },
      e: { fieldTitle: "Qual seu melhor e-mail?", content: "fefd@fds.com" },
      t: { fieldTitle: "Qual seu telefone?", content: "+5551995567237" },
      f: {
        fieldTitle: "Qual seu faturamento médio mensal hoje?",
        content: ["R$ 10 mil a R$ 50 mil/mês"],
      },
      m: {
        fieldTitle: "Em que momento você está no digital hoje?",
        content: ["Quero começar agora no digital"],
      },
      o: {
        fieldTitle: "O que mais te motiva a ir ao Outlier Experience?",
        content: ["Aumentar vendas com automação e dados"],
      },
    },
  },
};

describe("fluxo extract → score", () => {
  it("payload real = 29+8+13+10 = 60 quente", () => {
    const result = scoreLp1Lead(extractLp1Lead(realPayload));
    expect(result.leadScore).toBe(60);
    expect(result.faixa).toBe("quente");
    expect(result.classificacao).toBe("lead-quente");
    expect(result.breakdown).toEqual({
      faturamento: 29,
      momento: 8,
      ingresso: 13,
      objetivo: 10,
    });
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx vitest run src/lib/leadScore/index.test.ts`
Expected: FAIL — "Cannot find module './index'".

- [ ] **Step 3: Criar o barrel `src/lib/leadScore/index.ts`**

```typescript
export { extractLp1Lead } from "./extract";
export { scoreLp1Lead } from "./score";
export type {
  Ingresso,
  Faixa,
  Lp1Lead,
  LeadScoreResult,
  YayFormsPayload,
  YayFormsResponse,
  YayFormsAnswer,
} from "./types";
```

- [ ] **Step 4: Rodar a suíte inteira**

Run: `npm test`
Expected: PASS — todos os arquivos (config + extract + score + index).

- [ ] **Step 5: Type-check + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: sem erros.

- [ ] **Step 6: Commit**

```bash
git add src/lib/leadScore/index.ts src/lib/leadScore/index.test.ts
git commit -m "barrel do lead scoring + teste ponta a ponta"
```

---

## Self-Review (preenchido)

- **Cobertura do spec:** tabelas (Task 2) · extração payload→lead, content string/array, payload vazio (Task 4) · soma aditiva + faixas + "Outra" + opção desconhecida (Task 5) · fluxo ponta a ponta com payload real (Task 6). ✅
- **Sem placeholders:** todos os steps têm código/comando reais. ✅
- **Consistência de tipos:** `Lp1Lead`/`LeadScoreResult`/`YayFormsPayload` definidos na Task 3 e usados igual nas Tasks 4–6; `Faixa` definido cedo (Task 2 Step 4) por causa do import da config. `scoreLp1Lead`/`extractLp1Lead` com a mesma assinatura em todo lugar. ✅
- **Nota de ordenação:** `config/lp1/leadScore.ts` (Task 2) importa `Faixa` de `types.ts` (Task 3). Por isso a Task 2 Step 4 cria o `types.ts` mínimo antes de rodar; a Task 3 completa o arquivo. Acoplamento intencional e documentado.
