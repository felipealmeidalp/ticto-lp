import type { Metadata } from "next";
import { Header, Hero, FormCard, Footer } from "@/components/lp2-1";

export const metadata: Metadata = {
  title: "Crie sua conta grátis na Ticto | Ebulição",
  description:
    "Cadastre-se gratuitamente na maior e mais poderosa plataforma de vendas de produtos digitais e físicos do Brasil. Patrocinadora do Ebulição por Rafa Prado — crie sua conta e concorra a um iPhone 16 Pro.",
};

/**
 * LP2-1 — variante da LP2 (mesmo layout/conteúdo da campanha Ebulição), porém
 * com formulário de cadastro **nativo** (React/Next) no lugar do embed do
 * YayForms. Header/Hero/Footer são reaproveitados da LP2; só o `FormCard` muda.
 * A integração (captura → CRM + UTM/SCK/SRC) entra numa etapa seguinte.
 */
export default function Lp2_1Page() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-[#030712] text-white">
      {/* área superior (fundo escuro + glows) — full-bleed e responsivo */}
      <div className="relative w-full flex-1">
        {/* Glows teal do Figma (node 8304-57): dois clusters de blobs #5BBED9 muito
            borrados (blur ~460-480px) sangrando pelas bordas. Posições derivadas das
            coordenadas do Figma, em % → escalam com a viewport. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 opacity-80 lg:opacity-100"
          style={{
            backgroundImage: [
              // leve glow no topo-esquerdo — bem esfumaçado
              "radial-gradient(46% 42% at 0% 12%, rgba(91,190,217,0.20), transparent 88%)",
              // glow principal da esquerda — CENTER-LEFT (na altura do meio), sangra da borda
              "radial-gradient(56% 60% at 2% 50%, rgba(91,190,217,0.40), transparent 84%)",
              // glow forte na direita (o mais intenso), sangrando da borda direita
              "radial-gradient(56% 56% at 92% 64%, rgba(91,190,217,0.60), transparent 82%)",
              // bleed inferior (centro-direita)
              "radial-gradient(60% 46% at 72% 104%, rgba(91,190,217,0.36), transparent 84%)",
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
