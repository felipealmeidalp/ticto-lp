import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { syncLp1Lead } from "./syncLp1";
import { STAGE_BY_FAIXA } from "@/config/lp1/datacrazy";
import type { YayFormsPayload } from "@/lib/leadScore/types";

// Auth mockada: o client recebe sempre um token sem bater no Firebase.
vi.mock("./auth", () => ({
  getDatacrazyToken: vi.fn(async () => "tok-123"),
  clearDatacrazyToken: vi.fn(),
}));

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

// Payload real: vip + R$10–50k + começar agora + automação → score 60 (quente).
const payload: YayFormsPayload = {
  response: {
    geolocation: {
      city: "Cachoeirinha",
      state: "Rio Grande do Sul",
      country_name: "Brazil",
    },
    hiddenFields: { sck: "sck-1", src: "src-1", ingresso: "vip" },
    tracking: {
      utm_source: "source",
      utm_medium: "medium",
      utm_campaign: "campaign",
      utm_content: "content",
      utm_term: "term",
    },
    answers: {
      n: { fieldTitle: "Qual seu nome?", content: "felipe" },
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

type Call = [string, { method?: string; body?: string }];

/** fetch roteado: search → create lead → create business → update fields. */
function routedFetch(opts: { searchData: unknown[] }) {
  return vi.fn(async (url: string, init: { method?: string; body?: string }) => {
    const method = init?.method ?? "GET";
    if (url.includes("/leads?search=")) {
      return jsonResponse({ data: opts.searchData });
    }
    if (url.endsWith("/leads") && method === "POST") {
      return jsonResponse({ id: "lead-new", name: "felipe", email: "fefd@fds.com" });
    }
    if (url.endsWith("/businesses") && method === "POST") {
      return jsonResponse({ id: "biz-1" });
    }
    if (url.includes("/additional-fields/business/")) {
      return jsonResponse({ ok: true });
    }
    throw new Error(`fetch inesperado: ${method} ${url}`);
  });
}

const callsTo = (mock: { mock: { calls: Call[] } }, fragment: string) =>
  mock.mock.calls.filter(([url]) => url.includes(fragment));

beforeEach(() => {
  vi.stubEnv("DATACRAZY_API_URL", "https://crm.test/api/crm");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("syncLp1Lead", () => {
  it("lead novo: cria contato, negócio no stage 'quente' e preenche 14 campos", async () => {
    const fetchMock = routedFetch({ searchData: [] });
    vi.stubGlobal("fetch", fetchMock);

    const result = await syncLp1Lead(payload, { fieldDelayMs: 0 });

    expect(result.leadCreated).toBe(true);
    expect(result.crmLeadId).toBe("lead-new");
    expect(result.businessId).toBe("biz-1");
    expect(result.faixa).toBe("quente");
    expect(result.leadScore).toBe(60);
    expect(result.fieldsTotal).toBe(14);
    expect(result.fieldsUpdated).toBe(14);

    // Negócio criado no stage da faixa "quente", ligado ao lead recém-criado.
    const [, bizInit] = callsTo(fetchMock, "/businesses")[0];
    expect(JSON.parse(bizInit.body!)).toEqual({
      stageId: STAGE_BY_FAIXA.quente,
      leadId: "lead-new",
    });

    // 14 updates de campo, um por request.
    const fieldCalls = callsTo(fetchMock, "/additional-fields/business/biz-1/");
    expect(fieldCalls).toHaveLength(14);

    // A cidade vai com o valor do geolocation.
    const cidade = fieldCalls.find(([url]) =>
      url.endsWith("ed5fb2c2-9067-4e72-9101-68a0e3cda845"),
    );
    expect(JSON.parse(cidade![1].body!)).toEqual({ value: "Cachoeirinha" });
  });

  it("lead existente: não cria contato (created=false), mas cria o negócio", async () => {
    const fetchMock = routedFetch({
      searchData: [{ id: "lead-existente", email: "fefd@fds.com" }],
    });
    vi.stubGlobal("fetch", fetchMock);

    const result = await syncLp1Lead(payload, { fieldDelayMs: 0 });

    expect(result.leadCreated).toBe(false);
    expect(result.crmLeadId).toBe("lead-existente");
    // Nenhum POST /leads (sem criar contato).
    expect(
      callsTo(fetchMock, "/leads").filter(
        ([, init]) => (init.method ?? "GET") === "POST",
      ),
    ).toHaveLength(0);
    // Negócio ligado ao lead existente.
    const [, bizInit] = callsTo(fetchMock, "/businesses")[0];
    expect(JSON.parse(bizInit.body!).leadId).toBe("lead-existente");
  });

  it("pula campos vazios (só manda os preenchidos)", async () => {
    const fetchMock = routedFetch({ searchData: [] });
    vi.stubGlobal("fetch", fetchMock);

    // Payload mínimo: só ingresso + faturamento, sem tracking/geo.
    const minimo: YayFormsPayload = {
      response: {
        hiddenFields: { ingresso: "start" },
        answers: {
          n: { fieldTitle: "Qual seu nome?", content: "Ana" },
          e: { fieldTitle: "Qual seu melhor e-mail?", content: "ana@x.com" },
          t: { fieldTitle: "Qual seu telefone?", content: "5511999999999" },
          f: {
            fieldTitle: "Qual seu faturamento médio mensal hoje?",
            content: ["Até R$ 10 mil/mês"],
          },
        },
      },
    };

    const result = await syncLp1Lead(minimo, { fieldDelayMs: 0 });
    // Só faturamento + ingresso têm valor.
    expect(result.fieldsTotal).toBe(2);
    expect(callsTo(fetchMock, "/additional-fields/business/")).toHaveLength(2);
  });

  it("um campo que falha não derruba o fluxo (best-effort)", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const fetchMock = vi.fn(
      async (url: string, init: { method?: string }) => {
        const method = init?.method ?? "GET";
        if (url.includes("/leads?search=")) return jsonResponse({ data: [] });
        if (url.endsWith("/leads") && method === "POST")
          return jsonResponse({ id: "lead-new" });
        if (url.endsWith("/businesses") && method === "POST")
          return jsonResponse({ id: "biz-1" });
        if (url.includes("/additional-fields/business/")) {
          // Primeiro campo falha, o resto passa.
          if (url.endsWith("81568bff-093d-4e59-8b95-3aa94525871e")) {
            return jsonResponse({ message: "boom" }, 500);
          }
          return jsonResponse({ ok: true });
        }
        throw new Error(`inesperado ${url}`);
      },
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await syncLp1Lead(payload, { fieldDelayMs: 0 });
    expect(result.businessId).toBe("biz-1");
    expect(result.fieldsTotal).toBe(14);
    expect(result.fieldsUpdated).toBe(13); // 1 falhou, 13 passaram
  });
});
