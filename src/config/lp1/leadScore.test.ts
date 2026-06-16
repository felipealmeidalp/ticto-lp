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

  it("momento bate com a doc (máx 25)", () => {
    expect(
      MOMENTO_PONTOS["Já tenho operação consolidada (quero networking/inovação)"],
    ).toBe(25);
    expect(MOMENTO_PONTOS["Já vendo, mas quero estruturar/escalar"]).toBe(21);
    expect(MOMENTO_PONTOS["Quero começar agora no digital"]).toBe(8);
    expect(MOMENTO_PONTOS["Não atuo no digital (outra área/empresa)"]).toBe(4);
  });

  it("objetivo bate com a doc (máx 12)", () => {
    expect(OBJETIVO_PONTOS["Fazer conexões com grandes players do mercado"]).toBe(12);
    expect(OBJETIVO_PONTOS["Aumentar vendas com automação e dados"]).toBe(10);
    expect(OBJETIVO_PONTOS["Acompanhar tendências de IA e inovação"]).toBe(8);
    expect(OBJETIVO_PONTOS["Aprender a começar / montar meus funis"]).toBe(5);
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
