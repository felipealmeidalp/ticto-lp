import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  findLeadByEmail,
  createLead,
  findOrCreateLead,
  createBusiness,
  updateBusinessField,
} from "./client";
import { getDatacrazyToken } from "./auth";

// Auth mockada: o client recebe sempre "tok-123" sem bater no Firebase.
vi.mock("./auth", () => ({
  getDatacrazyToken: vi.fn(async () => "tok-123"),
  clearDatacrazyToken: vi.fn(),
}));

/** Cria uma Response JSON fake pra mockar o fetch. */
function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

const LEAD = {
  id: "4b703078-f5b8-4a00-8ce8-2f9f5be28972",
  name: "felipe Almeida",
  email: "felipperson@gmail.com",
  phone: "5551995567237",
  rawPhone: "5551995567237",
};

beforeEach(() => {
  vi.stubEnv("DATACRAZY_API_URL", "https://crm.test/api/crm");
  vi.mocked(getDatacrazyToken).mockClear();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("findLeadByEmail", () => {
  it("retorna null quando data está vazio", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ data: [] }));
    vi.stubGlobal("fetch", fetchMock);

    const lead = await findLeadByEmail("felipperson@gmail.com");
    expect(lead).toBeNull();

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(
      "https://crm.test/api/crm/leads?search=felipperson%40gmail.com",
    );
    expect(init.method).toBe("GET");
    expect(init.headers.Authorization).toBe("Bearer tok-123");
  });

  it("retorna o lead com e-mail correspondente", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse({ data: [LEAD] })),
    );
    const lead = await findLeadByEmail("FelipPerson@gmail.com"); // casa ignorando caixa
    expect(lead?.id).toBe(LEAD.id);
  });

  it("ignora resultados cujo e-mail não bate (match por nome)", async () => {
    const outro = { ...LEAD, id: "outro", email: "outra.pessoa@gmail.com" };
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse({ data: [outro] })),
    );
    const lead = await findLeadByEmail("felipperson@gmail.com");
    expect(lead).toBeNull();
  });

  it("lança erro em status não-ok", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse({ message: "boom" }, 500)),
    );
    await expect(findLeadByEmail("x@y.com")).rejects.toThrow(/HTTP 500/);
  });

  it("regenera o token e repete a chamada quando volta 401", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse({ message: "Unauthorized" }, 401))
      .mockResolvedValueOnce(jsonResponse({ data: [LEAD] }));
    vi.stubGlobal("fetch", fetchMock);

    const lead = await findLeadByEmail("felipperson@gmail.com");
    expect(lead?.id).toBe(LEAD.id); // sucesso na 2ª tentativa
    expect(fetchMock).toHaveBeenCalledTimes(2);
    // a 2ª busca do token foi com forceRefresh = true
    expect(vi.mocked(getDatacrazyToken)).toHaveBeenCalledWith(true);
  });
});

describe("createLead", () => {
  it("faz POST com o corpo correto e devolve o lead criado", async () => {
    const criado = {
      id: "4daec18f-b4f5-4a0b-91aa-1290fff82447",
      name: "felipe Almeida 2",
      email: "felipperson2@gmail.com",
      phone: "5551995567238",
    };
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(criado));
    vi.stubGlobal("fetch", fetchMock);

    const lead = await createLead({
      name: "felipe Almeida 2",
      email: "felipperson2@gmail.com",
      phone: "5551995567238",
    });
    expect(lead.id).toBe(criado.id);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://crm.test/api/crm/leads");
    expect(init.method).toBe("POST");
    expect(init.headers["Content-Type"]).toBe("application/json");
    expect(JSON.parse(init.body)).toEqual({
      name: "felipe Almeida 2",
      email: "felipperson2@gmail.com",
      phone: "5551995567238",
      tags: [],
    });
  });
});

describe("createBusiness", () => {
  it("faz POST com stageId + leadId e devolve o negócio", async () => {
    const biz = { id: "biz-1", stageId: "stage-1", leadId: "lead-1" };
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(biz));
    vi.stubGlobal("fetch", fetchMock);

    const result = await createBusiness({
      stageId: "stage-1",
      leadId: "lead-1",
    });
    expect(result.id).toBe("biz-1");

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://crm.test/api/crm/businesses");
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body)).toEqual({
      stageId: "stage-1",
      leadId: "lead-1",
    });
  });
});

describe("updateBusinessField", () => {
  it("faz POST no endpoint do campo com { value }", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ ok: true }));
    vi.stubGlobal("fetch", fetchMock);

    await updateBusinessField("biz-1", "field-9", "São Paulo");

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(
      "https://crm.test/api/crm/additional-fields/business/biz-1/field-9",
    );
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body)).toEqual({ value: "São Paulo" });
  });

  it("lança erro em status não-ok", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse({ message: "boom" }, 500)),
    );
    await expect(
      updateBusinessField("biz-1", "field-9", "x"),
    ).rejects.toThrow(/HTTP 500/);
  });
});

describe("findOrCreateLead", () => {
  it("não cria quando o lead já existe", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ data: [LEAD] }));
    vi.stubGlobal("fetch", fetchMock);

    const result = await findOrCreateLead({
      name: "felipe Almeida",
      email: "felipperson@gmail.com",
      phone: "5551995567237",
    });
    expect(result.created).toBe(false);
    expect(result.lead.id).toBe(LEAD.id);
    expect(fetchMock).toHaveBeenCalledTimes(1); // só o GET, sem POST
  });

  it("cria quando o lead não existe", async () => {
    const criado = { ...LEAD, id: "novo" };
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse({ data: [] })) // busca: nada
      .mockResolvedValueOnce(jsonResponse(criado)); // criação
    vi.stubGlobal("fetch", fetchMock);

    const result = await findOrCreateLead({
      name: "felipe Almeida",
      email: "felipperson@gmail.com",
      phone: "5551995567237",
    });
    expect(result.created).toBe(true);
    expect(result.lead.id).toBe("novo");
    expect(fetchMock).toHaveBeenCalledTimes(2); // GET + POST
  });
});
