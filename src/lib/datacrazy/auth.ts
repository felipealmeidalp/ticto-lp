import "server-only";

/**
 * Autenticação do Datacrazy (CRM), SERVER-SIDE.
 *
 * A API do Datacrazy não tem token estático: o login é via Firebase Identity
 * Toolkit (e-mail/senha → `idToken` que expira em ~1h). A gente faz o sign-in,
 * cacheia o token em memória (com margem de segurança) e regenera quando expira
 * ou quando uma chamada volta 401 (ver `datacrazyFetch` no client).
 *
 * Envs necessárias (SEGREDOS — sem NEXT_PUBLIC; ver `.env.example`):
 *  - DATACRAZY_EMAIL    → e-mail do usuário do CRM.
 *  - DATACRAZY_PASSWORD → senha.
 *  - DATACRAZY_AUTH_KEY → API key do Identity Toolkit (param `key` do endpoint).
 */

const SIGN_IN_URL =
  "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword";

/** Margem (s) pra renovar antes de expirar de fato. */
const EXPIRY_SAFETY_S = 60;

interface SignInResponse {
  idToken: string;
  expiresIn: string; // segundos, como string (ex.: "3600")
}

let cached: { token: string; expiresAt: number } | null = null;

async function signIn(): Promise<{ token: string; expiresAt: number }> {
  const email = process.env.DATACRAZY_EMAIL;
  const password = process.env.DATACRAZY_PASSWORD;
  const apiKey = process.env.DATACRAZY_AUTH_KEY;
  if (!email || !password || !apiKey) {
    throw new Error(
      "Credenciais do Datacrazy ausentes (DATACRAZY_EMAIL / DATACRAZY_PASSWORD / DATACRAZY_AUTH_KEY).",
    );
  }

  const res = await fetch(`${SIGN_IN_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      password,
      returnSecureToken: true,
      clientType: "CLIENT_TYPE_WEB",
    }),
  });

  const body: unknown = await res.json().catch(() => null);
  if (!res.ok) {
    // Nunca logar o corpo da request (tem a senha); o corpo da resposta é seguro.
    throw new Error(
      `Datacrazy auth falhou (HTTP ${res.status}): ${JSON.stringify(body)}`,
    );
  }

  const { idToken, expiresIn } = body as SignInResponse;
  const ttl = Number(expiresIn) || 3600;
  return {
    token: idToken,
    expiresAt: Date.now() + (ttl - EXPIRY_SAFETY_S) * 1000,
  };
}

/**
 * Retorna um `idToken` válido. Usa o cache em memória; se `forceRefresh` ou o
 * token estiver expirado, faz um novo sign-in.
 */
export async function getDatacrazyToken(forceRefresh = false): Promise<string> {
  if (!forceRefresh && cached && cached.expiresAt > Date.now()) {
    return cached.token;
  }
  cached = await signIn();
  return cached.token;
}

/** Limpa o token cacheado (ex.: ao receber 401). */
export function clearDatacrazyToken(): void {
  cached = null;
}
