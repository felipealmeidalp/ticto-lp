import Script from "next/script";

/**
 * Google Tag Manager — container único pras duas LPs (LP1 e LP2).
 * O ID do container vem da env `NEXT_PUBLIC_GTM_ID` (ex.: `GTM-XXXXXXX`).
 * Se a env não estiver setada, nada é injetado (não quebra dev/local sem GTM).
 *
 * São duas peças, conforme o snippet oficial do GTM:
 *  - `<GoogleTagManagerScript />` → vai no <head> (inicializa o dataLayer + carrega o gtm.js).
 *  - `<GoogleTagManagerNoScript />` → vai logo após a abertura do <body> (fallback sem JS).
 */

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export function GoogleTagManagerScript() {
  if (!GTM_ID) return null;

  return (
    <Script id="gtm-base" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}

export function GoogleTagManagerNoScript() {
  if (!GTM_ID) return null;

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
