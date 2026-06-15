import "server-only";
import { createHash } from "node:crypto";
import type { MetaUserData } from "./meta";
import {
  normalizeCity,
  normalizeCountry,
  normalizeEmail,
  normalizeName,
  normalizePhone,
  normalizeRegion,
  splitFullName,
} from "./normalize";

/**
 * advancedMatching — monta o `user_data` do evento da Meta (Advanced Matching).
 *
 * Pega os dados crus, NORMALIZA (regras em `normalize.ts`) e HASHEIA em
 * SHA-256/hex (string de 64 chars). Roda só no servidor (`server-only`) — é onde
 * temos os headers de geolocalização da Vercel e o crypto do Node.
 *
 * Os campos hasheáveis vão como ARRAY de 1 hash (`["<sha256>"]`), no formato que
 * a CAPI espera. `client_ip_address`/`client_user_agent`/`fbp`/`fbc` NÃO são
 * hasheados.
 */

/** SHA-256 de uma string, saída em Hexadecimal (64 chars). */
export function sha256Hex(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

/** Hasheia um valor normalizado e embrulha em array; vazio/undefined → undefined. */
function hashedField(normalized: string | undefined): string[] | undefined {
  if (!normalized) return undefined;
  return [sha256Hex(normalized)];
}

export type RawUserData = {
  /** Nome completo num campo só — separado em fn/ln aqui dentro. */
  fullName?: string;
  email?: string;
  phone?: string;
  /** Geolocalização (headers da Vercel). */
  city?: string;
  region?: string;
  country?: string;
  /** Não-hasheados. */
  clientIpAddress?: string;
  clientUserAgent?: string;
  fbp?: string;
  fbc?: string;
};

export type BuiltUserData = {
  /** Hasheado (SHA-256) — vai pra Meta E pro dataLayer. */
  userData: MetaUserData;
  /**
   * Mesmos campos hasheáveis, mas NORMALIZADOS SEM HASH — só pro dataLayer
   * (debug). NÃO vai pra Meta. Chaves iguais às do `userData` (em, ph, fn, ln,
   * ct, st, country) pra conferência 1:1.
   */
  raw: Record<string, string>;
};

/**
 * Constrói o `user_data` pronto pra Meta (hasheado) + a versão `raw` normalizada
 * sem hash (debug no dataLayer). Campos ausentes são omitidos dos dois.
 */
export function buildUserData(input: RawUserData): BuiltUserData {
  const { firstName, lastName } = input.fullName
    ? splitFullName(input.fullName)
    : { firstName: undefined, lastName: undefined };

  // Valores normalizados (ainda SEM hash) — base p/ as duas versões.
  const normalized: Record<string, string | undefined> = {
    em: input.email ? normalizeEmail(input.email) : undefined,
    ph: input.phone ? normalizePhone(input.phone) : undefined,
    fn: firstName ? normalizeName(firstName) : undefined,
    ln: lastName ? normalizeName(lastName) : undefined,
    ct: input.city ? normalizeCity(input.city) : undefined,
    st: input.region ? normalizeRegion(input.region) : undefined,
    country: input.country ? normalizeCountry(input.country) : undefined,
  };

  const userData: MetaUserData = {
    em: hashedField(normalized.em),
    ph: hashedField(normalized.ph),
    fn: hashedField(normalized.fn),
    ln: hashedField(normalized.ln),
    ct: hashedField(normalized.ct),
    st: hashedField(normalized.st),
    country: hashedField(normalized.country),
    client_ip_address: input.clientIpAddress,
    client_user_agent: input.clientUserAgent,
    fbp: input.fbp,
    fbc: input.fbc,
  };

  // Remove chaves undefined/"" das duas versões.
  const cleanedUserData = Object.fromEntries(
    Object.entries(userData).filter(([, v]) => v !== undefined && v !== ""),
  ) as MetaUserData;
  const raw = Object.fromEntries(
    Object.entries(normalized).filter(([, v]) => v !== undefined && v !== ""),
  ) as Record<string, string>;

  return { userData: cleanedUserData, raw };
}
