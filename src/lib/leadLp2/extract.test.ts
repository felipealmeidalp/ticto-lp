import { describe, it, expect } from "vitest";
import { extractLp2Lead, qualifyLp2Lead } from "./extract";
import type { YayFormsPayload } from "@/lib/leadScore/types";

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
      // Campo de TÍTULO do form (sem resposta) — contém "vender", não pode
      // sequestrar o match de "vende" da pergunta "Já vende online?".
      h1: {
        fieldTitle: "Crie sua conta e comece a vender hoje mesmo",
        content: null,
      },
      n: { fieldTitle: "Qual seu nome completo?", content: "Felipe Almeida" },
      d: { fieldTitle: "Qual seu CPF/CNPJ?", content: "123.456.789-00" },
      e: { fieldTitle: "Qual seu melhor e-mail?", content: "fe@fds.com" },
      t: { fieldTitle: "Qual seu celular?", content: "+5551995567237" },
      v: { fieldTitle: "Já vende online?", content: ["Sim"] },
      h2: { fieldTitle: "Obrigado por se cadastrar!", content: null },
    },
  },
};

describe("extractLp2Lead", () => {
  it("extrai identidade, CPF/CNPJ, vende online, tracking e geo", () => {
    const lead = extractLp2Lead(payload);
    expect(lead).toMatchObject({
      nome: "Felipe Almeida",
      email: "fe@fds.com",
      telefone: "+5551995567237",
      cpfCnpj: "123.456.789-00",
      jaVendeOnline: "Sim",
      utmSource: "source",
      utmMedium: "medium",
      utmCampaign: "campaign",
      utmContent: "content",
      utmTerm: "term",
      sck: "sck-1",
      src: "src-1",
      cidade: "Cachoeirinha",
      estado: "Rio Grande do Sul",
      pais: "Brazil",
    });
  });

  it("usa strings vazias/null quando o campo não vem", () => {
    const lead = extractLp2Lead({ response: { answers: {} } });
    expect(lead.nome).toBe("");
    expect(lead.email).toBe("");
    expect(lead.telefone).toBe("");
    expect(lead.cpfCnpj).toBeNull();
    expect(lead.jaVendeOnline).toBeNull();
    expect(lead.cidade).toBeNull();
  });

  it("ignora campo de título sem resposta (header não sequestra o match)", () => {
    // "comece a vender hoje mesmo" contém "vende" mas tem content null; a resposta
    // real é o campo "Já vende online?".
    const lead = extractLp2Lead({
      response: {
        answers: {
          h: {
            fieldTitle: "Crie sua conta e comece a vender hoje mesmo",
            content: null,
          },
          v: { fieldTitle: "Já vende online?", content: ["Sim"] },
        },
      },
    });
    expect(lead.jaVendeOnline).toBe("Sim");
    expect(qualifyLp2Lead(lead)).toBe("qualificado");
  });

  it("casa o título de forma tolerante a acento/caixa", () => {
    const lead = extractLp2Lead({
      response: {
        answers: {
          v: { fieldTitle: "JÁ VENDE ONLINE?", content: ["Ainda Não"] },
        },
      },
    });
    expect(lead.jaVendeOnline).toBe("Ainda Não");
  });
});

describe("qualifyLp2Lead", () => {
  it("Sim → qualificado", () => {
    expect(qualifyLp2Lead(extractLp2Lead(payload))).toBe("qualificado");
  });

  it("'Ainda Não' → desqualificado", () => {
    const lead = extractLp2Lead({
      response: {
        answers: {
          v: { fieldTitle: "Já vende online?", content: ["Ainda Não"] },
        },
      },
    });
    expect(lead.jaVendeOnline).toBe("Ainda Não");
    expect(qualifyLp2Lead(lead)).toBe("desqualificado");
  });

  it("ausente/vazio → desqualificado (conservador)", () => {
    const lead = extractLp2Lead({ response: { answers: {} } });
    expect(qualifyLp2Lead(lead)).toBe("desqualificado");
  });
});
