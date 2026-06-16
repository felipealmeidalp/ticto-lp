import { describe, it, expect } from "vitest";
import { extractLp1Lead } from "./extract";
import type { YayFormsPayload } from "./types";

const payload: YayFormsPayload = {
  response: {
    geolocation: {
      city: "Cachoeirinha",
      state: "Rio Grande do Sul",
      region: "RS",
      country_code: "BR",
      country_name: "Brazil",
    },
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
    expect(lead.cidade).toBe("Cachoeirinha");
    expect(lead.estado).toBe("Rio Grande do Sul");
    expect(lead.pais).toBe("Brazil");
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
