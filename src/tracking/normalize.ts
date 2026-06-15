/**
 * normalize — regras de normalização dos dados ANTES de hashear pra Meta.
 *
 * Funções puras (sem crypto, sem Node), seguindo as regras de Advanced Matching
 * da Meta. A saída ainda NÃO é hasheada — quem hasheia é `advancedMatching.ts`.
 */

/** Remove acentos/diacríticos (NFD + corta os combining marks). */
function stripAccents(value: string): string {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

/** País (x-vercel-ip-country, ex.: "BR"): só caixa baixa. */
export function normalizeCountry(raw: string): string {
  return raw.trim().toLowerCase();
}

/** Estado/região (x-vercel-ip-country-region, ex.: "SP"): só caixa baixa. */
export function normalizeRegion(raw: string): string {
  return raw.trim().toLowerCase();
}

/**
 * Cidade (x-vercel-ip-city, vem URL-encoded, ex.: "S%C3%A3o%20Paulo"):
 * remove URL-encode → caixa baixa → remove acentos → remove espaços e tudo que
 * não for [a-z0-9]. Ex.: "São Paulo" → "saopaulo".
 */
export function normalizeCity(raw: string): string {
  let value = raw;
  try {
    value = decodeURIComponent(raw);
  } catch {
    // já estava decodificado (ou encode malformado) — segue com o original
  }
  return stripAccents(value.toLowerCase()).replace(/[^a-z0-9]/g, "");
}

/**
 * E-mail: caixa baixa + trim. Mantém o "@" e os pontos.
 * Ex.: "Fulano.Detal@Gmail.com" → "fulano.detal@gmail.com".
 */
export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

/**
 * Nome/sobrenome: caixa baixa, remove acentos e tudo que não for [a-z0-9]
 * (espaços e pontuação somem). Ex.: "João" → "joao"; "D'Ávila Silva" → "davilasilva".
 */
export function normalizeName(raw: string): string {
  return stripAccents(raw.toLowerCase()).replace(/[^a-z0-9]/g, "");
}

/**
 * Telefone: só dígitos (remove espaços e qualquer caractere). Espera o padrão
 * DDI + DDD + número. Ex.: "+55 (11) 99999-8888" → "5511999998888".
 */
export function normalizePhone(raw: string): string {
  return raw.replace(/\D/g, "");
}

/**
 * Separa um "nome completo" em primeiro nome (fn) e sobrenome (ln):
 * tudo antes do 1º espaço vira `firstName`, o restante vira `lastName`.
 * Ex.: "luiz felipe almeida lopes" → { firstName: "luiz", lastName: "felipe almeida lopes" }.
 * Se só houver um nome (ex.: "luiz"), retorna só `firstName` (sem `lastName`).
 */
export function splitFullName(full: string): {
  firstName: string;
  lastName?: string;
} {
  const trimmed = full.trim().replace(/\s+/g, " ");
  const firstSpace = trimmed.indexOf(" ");
  if (firstSpace === -1) {
    return { firstName: trimmed };
  }
  return {
    firstName: trimmed.slice(0, firstSpace),
    lastName: trimmed.slice(firstSpace + 1),
  };
}
