import { Header, Hero, FormCard, Footer } from "@/components/lp2";

/**
 * LP2 — página de cadastro Ticto (campanha Ebulição / sorteio iPhone 16 Pro).
 * Layout do Figma "LPs 2025" (node 8304-51): coluna esquerda escura com a oferta
 * + card branco de cadastro à direita, sobre fundo escuro com glows azuis.
 */
export default function Lp2Page() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-[#030712] text-white">
      {/* área superior (fundo escuro + glows) — full-bleed e responsivo */}
      <div className="relative w-full flex-1">
        {/* Glows teal do Figma (blobs #5BBED9 borrados): camada full-bleed, posições
            em % → escalam com a viewport em qualquer largura, sem faixas nas laterais. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage: [
              "radial-gradient(55% 42% at 30% 40%, rgba(91,190,217,0.16), transparent 72%)",
              "radial-gradient(34% 30% at 3% 12%, rgba(91,190,217,0.16), transparent 70%)",
              "radial-gradient(46% 40% at 56% 72%, rgba(91,190,217,0.10), transparent 72%)",
            ].join(","),
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-24 lg:px-[112px]">
          <div>
            <Header />
            {/* mobile: hero @y108 (gap ~37 do header). desktop: form @y182, hero @y202 */}
            <div className="mt-9 flex flex-col gap-9 lg:mt-[75px] lg:flex-row lg:items-start lg:gap-[103px]">
              <Hero className="lg:mt-5" />
              <FormCard />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
