/**
 * mock — valores fixos pra DEV LOCAL.
 *
 * A geolocalização do Advanced Matching (país/estado/cidade) vem dos headers da
 * Vercel (`x-vercel-ip-*`), que só existem no deploy. Em local esses headers não
 * existem, então usamos estes valores hardcoded pra conseguir testar o fluxo sem
 * deploy. Só é usado FORA de produção (ver `src/app/api/meta/route.ts`).
 *
 * A cidade vai com acento/espaço de propósito ("São Paulo") pra exercitar a
 * normalização (vira "saopaulo").
 */
export const MOCK_GEO = {
  country: "BR",
  region: "SP",
  city: "São Paulo",
} as const;
