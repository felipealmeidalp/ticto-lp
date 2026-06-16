import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { getDatacrazyToken, clearDatacrazyToken } from "./auth";

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

const signIn = (idToken: string, expiresIn = "3600") =>
  jsonResponse({ idToken, expiresIn });

beforeEach(() => {
  clearDatacrazyToken();
  vi.stubEnv("DATACRAZY_EMAIL", "felipe@x.com");
  vi.stubEnv("DATACRAZY_PASSWORD", "secret-pw");
  vi.stubEnv("DATACRAZY_AUTH_KEY", "fb-key");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  clearDatacrazyToken();
});

describe("getDatacrazyToken", () => {
  it("faz sign-in no Identity Toolkit e devolve o idToken", async () => {
    const fetchMock = vi.fn().mockResolvedValue(signIn("tok-abc"));
    vi.stubGlobal("fetch", fetchMock);

    const token = await getDatacrazyToken();
    expect(token).toBe("tok-abc");

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toContain("identitytoolkit.googleapis.com");
    expect(url).toContain("key=fb-key");
    expect(JSON.parse(init.body)).toMatchObject({
      email: "felipe@x.com",
      password: "secret-pw",
      returnSecureToken: true,
      clientType: "CLIENT_TYPE_WEB",
    });
  });

  it("cacheia o token (não re-loga na 2ª chamada)", async () => {
    const fetchMock = vi.fn().mockResolvedValue(signIn("tok-abc"));
    vi.stubGlobal("fetch", fetchMock);

    await getDatacrazyToken();
    await getDatacrazyToken();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("forceRefresh ignora o cache e re-loga", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(signIn("tok-1"))
      .mockResolvedValueOnce(signIn("tok-2"));
    vi.stubGlobal("fetch", fetchMock);

    expect(await getDatacrazyToken()).toBe("tok-1");
    expect(await getDatacrazyToken(true)).toBe("tok-2");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("erro claro quando faltam credenciais", async () => {
    vi.stubEnv("DATACRAZY_EMAIL", "");
    vi.stubGlobal("fetch", vi.fn());
    await expect(getDatacrazyToken()).rejects.toThrow(/Credenciais do Datacrazy/);
  });

  it("lança em falha de autenticação (status não-ok)", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse({ error: { message: "INVALID" } }, 400)),
    );
    await expect(getDatacrazyToken()).rejects.toThrow(/auth falhou.*HTTP 400/);
  });
});
