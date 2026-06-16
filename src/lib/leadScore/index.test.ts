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
