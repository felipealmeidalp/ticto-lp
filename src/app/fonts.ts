import localFont from "next/font/local";
import { Space_Grotesk } from "next/font/google";

// Tomato Grotesk — usada nos títulos (H1–H4) e CTAs. No design só aparece em 700,
// mas mantemos alguns pesos extras pra ter folga. Arquivos convertidos pra woff2.
export const tomatoGrotesk = localFont({
  src: [
    { path: "../fonts/tomato-grotesk/TomatoGrotesk-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/tomato-grotesk/TomatoGrotesk-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/tomato-grotesk/TomatoGrotesk-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/tomato-grotesk/TomatoGrotesk-ExtraBold.woff2", weight: "800", style: "normal" },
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
