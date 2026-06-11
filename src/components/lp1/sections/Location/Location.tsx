import Image from "next/image";

import { hotels } from "@/config/lp1/hotels";

/**
 * Seção Local (Teatro Bradesco): fundo com a foto interna do teatro, um card de
 * vidro com logo/descrição/mapa/data + CTA à esquerda e os hotéis recomendados
 * (grid 2×2) à direita. Um glow vermelho desfocado dá profundidade ao fundo —
 * sem `overflow-hidden`, ele vaza da seção (igual ao original).
 *
 * Larguras fiéis ao original: container real (1520/px-24 → conteúdo 1248 em 1440),
 * coluna esquerda travada em `min-w-[560px]` e direita com largura natural do grid.
 */
export function Location() {
  return (
    <section
      id="local"
      className="relative overflow-x-clip bg-black bg-top bg-no-repeat py-[72px] text-white bg-[length:100%_auto] md:bg-[length:1920px_auto] md:pt-[104px] min-[1920px]:bg-cover"
      style={{ backgroundImage: "url(/images/out25-bg-loc_small.webp)" }}
    >
      <div className="mx-auto w-full max-w-[1520px] px-6 md:px-24">
        <div className="relative z-10 flex flex-col justify-between gap-10 md:flex-row md:items-end">
          {/* Coluna esquerda: card de vidro com infos do local (trava em 560px) */}
          <div className="relative w-full md:h-full md:min-w-[560px]">
            <div className="relative flex flex-col items-start gap-8 rounded-[15px] border border-white/10 bg-gradient-to-b from-[rgba(0,0,0,0.16)] to-black px-5 py-[35px] backdrop-blur-[61px] md:px-10 md:py-[69px]">
              <Image
                src="/images/teatro-bradesco.webp"
                alt="Teatro Bradesco"
                width={298}
                height={57}
              />

              {/* Pin de localização flutuando acima do card (desktop). */}
              <Image
                src="/images/out25-icon-loc.avif"
                alt=""
                aria-hidden
                width={179}
                height={247}
                className="absolute right-[38px] top-[-89px] hidden md:block"
              />

              <p className="max-w-[465px] font-sans text-[16px] leading-[135%] text-muted md:text-[18px]">
                Agora, em 2025, vamos além.
                <br />
                <br />
                Serão <b>3 dias</b> de uma{" "}
                <b className="text-gradient-cta font-bold">
                  experiência imersiva, cinematográfica e transformadora,
                </b>{" "}
                projetada para impactar profundamente o mercado digital, reunir
                mentes brilhantes e gerar conexões que impulsionam negócios de
                verdade.
              </p>

              <Image
                src="/images/mapa.avif"
                alt="Mapa do Teatro Bradesco"
                width={480}
                height={147}
                className="w-full rounded-[12px]"
              />

              <div className="flex w-full flex-col items-start justify-between gap-4 md:flex-row md:items-center md:gap-[10px]">
                <div className="order-2 flex flex-row items-center gap-2 md:order-1">
                  <Image
                    src="/images/calendario.webp"
                    alt=""
                    aria-hidden
                    width={50}
                    height={50}
                  />
                  <span className="text-center text-[14px] font-normal leading-snug text-white md:text-left">
                    29 e 30/09 e 01/10 <br />
                    Teatro Bradesco - SP
                  </span>
                </div>

                {/* CTA próprio da seção: 242px fixo COM seta ↗ (texto) sempre
                    visível — distinto do CTAButton (360px) e do navbar (sem seta). */}
                <a href="#ingressos" className="order-1 md:order-2">
                  <button
                    type="button"
                    className="group inline-flex min-w-[242px] items-center justify-center gap-2 rounded-[1000px] border border-[#FF7D12] bg-gradient-cta px-4 py-4 font-tomato text-[15px] font-bold text-white shadow-[0px_4px_7px_0px_rgba(0,0,0,0.10)] transition-all duration-150 ease-in-out hover:border-white hover:bg-white hover:bg-none hover:text-black md:px-6"
                  >
                    Garantir meu ingresso
                    <span className="text-[18px] font-light">↗</span>
                  </button>
                </a>
              </div>
            </div>
          </div>

          {/* Coluna direita: hotéis recomendados (largura natural do grid) */}
          <div className="flex flex-col items-start gap-[38px]">
            <h3 className="hidden w-full text-center font-tomato text-[36px] font-bold leading-none text-[#f9f9f9] md:block">
              Hotéis recomendados
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              {hotels.map((hotel) => (
                <div
                  key={hotel.name}
                  className="flex flex-col gap-6 rounded-[10px] border border-white/10 bg-black/10 p-[26px] shadow"
                >
                  <h4 className="text-gradient-cta inline-block max-w-[228px] font-tomato text-lg font-bold leading-tight">
                    {hotel.name}
                  </h4>
                  <div className="flex flex-col gap-2">
                    <strong className="text-white">Endereço</strong>
                    <address className="not-italic leading-[22.4px] text-[#f9f9f9]">
                      {hotel.address}
                    </address>
                  </div>
                  <div className="flex flex-col gap-2">
                    <strong className="text-white">Reservas</strong>
                    <a
                      href={`tel:${hotel.phone}`}
                      className="text-[#f9f9f9] transition-colors hover:text-white"
                    >
                      {hotel.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Glow vermelho desfocado no centro: lido como um brilho quente sobre o
          fundo escuro do teatro. Último filho da section, atrás do conteúdo. */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[801.785px] w-[302.447px] -translate-x-1/2 -translate-y-1/2 -rotate-90 rounded-full bg-[#FF082A] opacity-15 blur-[372.8px]" />
    </section>
  );
}
