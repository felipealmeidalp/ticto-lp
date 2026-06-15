import type { Metadata } from "next";
import { tomatoGrotesk, spaceGrotesk } from "./fonts";
import {
  GoogleTagManagerScript,
  GoogleTagManagerNoScript,
} from "@/components/tracking/GoogleTagManager";
import { PageViewTracker } from "@/components/tracking/PageViewTracker";
import "./globals.css";

export const metadata: Metadata = {
  title: "Outlier Experience 2025",
  description:
    "O principal evento presencial de marketing digital da Ticto. Garanta seu ingresso para o Outlier Experience 2025.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${tomatoGrotesk.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        <GoogleTagManagerScript />
        <GoogleTagManagerNoScript />
        <PageViewTracker />
        {children}
      </body>
    </html>
  );
}
