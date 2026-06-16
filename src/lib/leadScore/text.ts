/**
 * Normalização de texto compartilhada pelo lead scoring da LP1.
 *
 * Usada tanto na extração (casar o `fieldTitle` da pergunta) quanto na pontuação
 * (casar a resposta crua contra as chaves das tabelas). Deixa o texto tolerante a
 * acento, caixa e espaços extras: NFD → remove diacríticos → caixa baixa →
 * colapsa espaços → trim. Mesmo padrão de `src/tracking/normalize.ts`
 * (`\p{Diacritic}` com flag `u`).
 */
export function normalizeText(s: string): string {
  return s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}
