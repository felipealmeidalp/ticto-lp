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
    cidade: null,
    estado: null,
    pais: null,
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
