/**
 * metaCookies — leitura dos cookies do Meta Pixel no CLIENTE (browser).
 *
 * O Pixel da Meta seta dois cookies no navegador:
 *  - `_fbp` → identificador do browser (sempre que o Pixel carrega).
 *  - `_fbc` → derivado do `fbclid` da URL (só quando o usuário veio de um anúncio).
 *
 * Esses valores entram no `user_data` do evento da Conversions API (server-side)
 * pra melhorar a correspondência/atribuição na Meta.
 *
 * ⚠️ Race condition: o Pixel pode ainda NÃO ter setado os cookies quando lemos
 * (ex.: primeiríssimo PageView). Nesse caso retornamos `undefined` e o evento é
 * enviado sem eles — aceitável pro PageView (sem dado do cliente ainda).
 */

export type MetaCookies = {
  fbp?: string;
  fbc?: string;
};

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const escaped = name.replace(/([.$?*|{}()[\]\\/+^])/g, "\\$1");
  const match = document.cookie.match(
    new RegExp("(?:^|; )" + escaped + "=([^;]*)"),
  );
  return match ? decodeURIComponent(match[1]) : undefined;
}

/** Lê `_fbp` e `_fbc` do navegador. Campos ausentes voltam `undefined`. */
export function getMetaCookies(): MetaCookies {
  return {
    fbp: readCookie("_fbp"),
    fbc: readCookie("_fbc"),
  };
}
