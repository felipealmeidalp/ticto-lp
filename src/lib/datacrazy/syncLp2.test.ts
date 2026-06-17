import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { syncLp2Lead } from "./syncLp2";
import { STAGE_BY_QUALIFICACAO, BUSINESS_FIELD_IDS } from "@/config/lp2/datacrazy";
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

// Payload real: vende online "Sim" → qualificado. 12 campos preenchidos.
const payload: YayFormsPayload = {
  response: {
    geolocation: {
      city: "Cachoeirinha",
      state: "Rio Grande do Sul",
      country_name: "Brazil",
    },
    hiddenFields: { sck: "sck-1", src: "src-1" },
    tracking: {
      utm_source: "source",
      utm_medium: "medium",
      utm_campaign: "campaign",
      utm_content: "content",
      utm_term: "term",
    },
    answers: {
      h1: {
        fieldTitle: "Crie sua conta e comece a vender hoje mesmo",
        content: null,
      },
      n: { fieldTitle: "Qual seu nome completo?", content: "felipe" },
      d: { fieldTitle: "Qual seu CPF/CNPJ?", content: "123.456.789-00" },
      e: { fieldTitle: "Qual seu melhor e-mail?", content: "fefd@fds.com" },
      t: { fieldTitle: "Qual seu celular?", content: "+5551995567237" },
      v: { fieldTitle: "Já vende online?", content: ["Sim"] },
      h2: { fieldTitle: "Obrigado por se cadastrar!", content: null },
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

describe("syncLp2Lead", () => {
  it("lead novo + 'Sim': cria contato, negócio no stage 'qualificado' e 12 campos", async () => {
    const fetchMock = routedFetch({ searchData: [] });
    vi.stubGlobal("fetch", fetchMock);

    const result = await syncLp2Lead(payload, { fieldDelayMs: 0 });

    expect(result.leadCreated).toBe(true);
    expect(result.crmLeadId).toBe("lead-new");
    expect(result.businessId).toBe("biz-1");
    expect(result.qualificacao).toBe("qualificado");
    expect(result.fieldsTotal).toBe(12);
    expect(result.fieldsUpdated).toBe(12);

    // Negócio no stage da qualificação, ligado ao lead recém-criado.
    const [, bizInit] = callsTo(fetchMock, "/businesses")[0];
    expect(JSON.parse(bizInit.body!)).toEqual({
      stageId: STAGE_BY_QUALIFICACAO.qualificado,
      leadId: "lead-new",
    });

    // 12 updates, um por request.
    const fieldCalls = callsTo(fetchMock, "/additional-fields/business/biz-1/");
    expect(fieldCalls).toHaveLength(12);

    // CPF/CNPJ vai com o valor cru do form.
    const cpf = fieldCalls.find(([url]) => url.endsWith(BUSINESS_FIELD_IDS.cpfCnpj));
    expect(JSON.parse(cpf![1].body!)).toEqual({ value: "123.456.789-00" });

    // "Já vende online?" vai com a resposta crua ("Sim").
    const vende = fieldCalls.find(([url]) =>
      url.endsWith(BUSINESS_FIELD_IDS.jaVendeOnline),
    );
    expect(JSON.parse(vende![1].body!)).toEqual({ value: "Sim" });
  });

  it("resposta 'Ainda Não' → negócio no stage 'desqualificado'", async () => {
    const fetchMock = routedFetch({ searchData: [] });
    vi.stubGlobal("fetch", fetchMock);

    const naoVende: YayFormsPayload = {
      response: {
        answers: {
          n: { fieldTitle: "Qual seu nome completo?", content: "Ana" },
          e: { fieldTitle: "Qual seu melhor e-mail?", content: "ana@x.com" },
          t: { fieldTitle: "Qual seu celular?", content: "5511999999999" },
          v: { fieldTitle: "Já vende online?", content: ["Ainda Não"] },
        },
      },
    };

    const result = await syncLp2Lead(naoVende, { fieldDelayMs: 0 });
    expect(result.qualificacao).toBe("desqualificado");
    const [, bizInit] = callsTo(fetchMock, "/businesses")[0];
    expect(JSON.parse(bizInit.body!).stageId).toBe(
      STAGE_BY_QUALIFICACAO.desqualificado,
    );
    // Só "Já vende online?" tem valor (sem CPF/tracking/geo) e grava "Ainda Não".
    expect(result.fieldsTotal).toBe(1);
    const vende = callsTo(fetchMock, "/additional-fields/business/")[0];
    expect(JSON.parse(vende[1].body!)).toEqual({ value: "Ainda Não" });
  });

  it("lead existente: não cria contato (created=false), mas cria o negócio", async () => {
    const fetchMock = routedFetch({
      searchData: [{ id: "lead-existente", email: "fefd@fds.com" }],
    });
    vi.stubGlobal("fetch", fetchMock);

    const result = await syncLp2Lead(payload, { fieldDelayMs: 0 });

    expect(result.leadCreated).toBe(false);
    expect(result.crmLeadId).toBe("lead-existente");
    expect(
      callsTo(fetchMock, "/leads").filter(
        ([, init]) => (init.method ?? "GET") === "POST",
      ),
    ).toHaveLength(0);
    const [, bizInit] = callsTo(fetchMock, "/businesses")[0];
    expect(JSON.parse(bizInit.body!).leadId).toBe("lead-existente");
  });

  it("um campo que falha não derruba o fluxo (best-effort)", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const fetchMock = vi.fn(async (url: string, init: { method?: string }) => {
      const method = init?.method ?? "GET";
      if (url.includes("/leads?search=")) return jsonResponse({ data: [] });
      if (url.endsWith("/leads") && method === "POST")
        return jsonResponse({ id: "lead-new" });
      if (url.endsWith("/businesses") && method === "POST")
        return jsonResponse({ id: "biz-1" });
      if (url.includes("/additional-fields/business/")) {
        if (url.endsWith(BUSINESS_FIELD_IDS.utmSource)) {
          return jsonResponse({ message: "boom" }, 500);
        }
        return jsonResponse({ ok: true });
      }
      throw new Error(`inesperado ${url}`);
    });
    vi.stubGlobal("fetch", fetchMock);

    const result = await syncLp2Lead(payload, { fieldDelayMs: 0 });
    expect(result.businessId).toBe("biz-1");
    expect(result.fieldsTotal).toBe(12);
    expect(result.fieldsUpdated).toBe(11); // 1 falhou, 11 passaram
  });
});
