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
