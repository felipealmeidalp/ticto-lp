import Image from "next/image";

import { Button } from "@/components/ui";
import { hotels } from "@/config/hotels";

/**
 * Seção Local (Teatro Bradesco): fundo com a foto interna do teatro, um card de
 * vidro com logo/descrição/mapa/data + CTA à esquerda e os hotéis recomendados
 * (grid 2×2) à direita. Um glow vermelho desfocado dá profundidade ao fundo.
 */
export function Location() {
  return (
    <section
      id="local"
      className="relative overflow-hidden bg-black bg-top bg-no-repeat py-[72px] text-white bg-[length:100%_auto] md:bg-[length:1920px_auto] md:pt-[104px]"
      style={{ backgroundImage: "url(/images/out25-bg-loc_small.webp)" }}
    >
      {/* Glow vermelho desfocado (decorativo). */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[802px] w-[302px] -translate-x-1/2 -translate-y-1/2 -rotate-90 rounded-full bg-[#FF082A] opacity-15 blur-[372px]" />

      <div className="mx-auto w-full max-w-[1425px] px-6 md:px-12">
        <div className="relative z-10 flex flex-col justify-between gap-10 md:flex-row md:items-end">
          {/* Coluna esquerda: card de vidro com infos do local (~48%) */}
          <div className="relative w-full md:min-w-0 md:flex-1">
            <div className="relative flex flex-col items-start gap-8 rounded-[15px] border border-white/10 bg-gradient-to-b from-black/15 to-black px-5 py-[35px] backdrop-blur-[61px] md:px-10 md:py-[69px]">
              {/* Pin de localização flutuando acima do card (desktop). */}
              <Image
                src="/images/out25-icon-loc.avif"
                alt=""
                aria-hidden
                width={179}
                height={247}
                className="absolute right-[38px] top-[-89px] z-10 hidden md:block"
              />

              <Image
                src="/images/teatro-bradesco.webp"
                alt="Teatro Bradesco"
                width={298}
                height={57}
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

                <Button
                  href="#ingressos"
                  variant="cta"
                  size="card"
                  arrow="always"
                  className="order-1 min-w-[242px] border border-accent hover:border-white md:order-2 md:text-[15px]"
                >
                  Garantir meu ingresso
                </Button>
              </div>
            </div>
          </div>

          {/* Coluna direita: hotéis recomendados (~52%) */}
          <div className="flex w-full flex-col items-start gap-[38px] md:min-w-0 md:flex-[1.08]">
            <h3 className="hidden w-full text-center font-tomato text-[36px] font-bold leading-none text-gray-300 md:block">
              Hotéis recomendados
            </h3>

            <div className="grid w-full gap-4 sm:grid-cols-2">
              {hotels.map((hotel) => (
                <div
                  key={hotel.name}
                  className="flex flex-col gap-6 rounded-[10px] border border-white/10 bg-black/10 p-[26px]"
                >
                  <h4 className="text-gradient-cta inline-block max-w-[228px] font-tomato text-lg font-bold leading-tight">
                    {hotel.name}
                  </h4>
                  <div className="flex flex-col gap-2">
                    <strong className="font-bold text-white">Endereço</strong>
                    <address className="not-italic leading-[22.4px] text-gray-300">
                      {hotel.address}
                    </address>
                  </div>
                  <div className="flex flex-col gap-2">
                    <strong className="font-bold text-white">Reservas</strong>
                    <a
                      href={`tel:${hotel.phone}`}
                      className="text-gray-300 transition-colors hover:text-white"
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
    </section>
  );
}
