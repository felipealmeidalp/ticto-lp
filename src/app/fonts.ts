import localFont from "next/font/local";
import { Space_Grotesk } from "next/font/google";

// Tomato Grotesk — usada nos títulos (H1–H4) e CTAs. Arquivos EXATOS do site
// original (lp3.outlierxp.com.br). O original só publica os pesos 300/400/700/900;
// por isso não há 500/800: classes como `font-medium` (500) caem no 400 e
// `font-extrabold` (800) cai no 900 — replicando fielmente o render do original.
export const tomatoGrotesk = localFont({
  src: [
    { path: "../fonts/tomato-grotesk/TomatoGrotesk-Light.woff2", weight: "300", style: "normal" },
    { path: "../fonts/tomato-grotesk/TomatoGrotesk-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/tomato-grotesk/TomatoGrotesk-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/tomato-grotesk/TomatoGrotesk-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-tomato-grotesk",
  display: "swap",
});

// Space Grotesk — corpo de texto, navegação, labels. Variável no Google Fonts.
export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});
