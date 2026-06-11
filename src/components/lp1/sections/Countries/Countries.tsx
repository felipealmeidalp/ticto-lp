import Image from "next/image";

import { countries } from "@/config/lp1/countries";

/** Degradê da base: transparente até 48%, dissolvendo em preto no fim. */
const BOTTOM_FADE =
  "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 48%, rgba(0,0,0,1) 100%)";

/**
 * Seção "Pessoas de mais de 12 países...": fundo com a Terra vista do espaço
 * (background CSS de 1920px ancorado no topo, igual ao original), título e a
 * fileira de 12 bandeiras (44px).
 *
 * Altura controlada por padding (`pt-128 pb-552` no desktop) — o `pb` enorme dá
 * espaço para a curva da Terra e para o vetor decorativo "2" transbordar a base.
 * Sem `overflow-hidden`: o vetor em `top-[43%]` cruza para a próxima seção
 * (Ingressos), que tem fundo transparente + z-10 para deixá-lo transparecer.
 */
export function Countries() {
  return (
    <section
      id="countries"
      className="relative z-[1] bg-[url('/images/out25-bg-countries-mob_small.avif')] bg-top bg-no-repeat bg-[length:480px_auto] pb-[155px] pt-[42px] md:bg-[url('/images/out25-bg-countries_small.webp')] md:bg-[length:1920px_auto] md:pb-[552px] md:pt-[128px] min-[1920px]:bg-cover"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[1520px] flex-col items-center justify-center gap-[114px] px-6 md:gap-[32px] md:px-24">
        <h2 className="w-full max-w-[22ch] text-center font-tomato text-[24px] font-bold leading-[115%] text-secondary md:text-[36px] md:leading-[46px]">
          Pessoas de mais de
          <br />
          12 países vieram na primeira edição do Outlier XP
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-4 px-6 md:gap-6 md:px-0">
          {countries.map((country) => (
            <Image
              key={country.name}
              src={country.flag}
              alt={country.name}
              title={country.name}
              width={44}
              height={44}
              className="h-auto w-[44px]"
            />
          ))}
        </div>
      </div>

      {/* Degradê na base: funde a Terra em preto p/ a próxima seção. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[373px]"
        style={{ backgroundImage: BOTTOM_FADE }}
      />

      {/* Vetor "2" translúcido — metade fica fora à esquerda (-translate-x-1/2) e
          transborda a base, cruzando p/ a seção de Ingressos. */}
      <Image
        src="/images/vetor-countries-tickets.webp"
        alt=""
        aria-hidden
        width={998}
        height={998}
        className="pointer-events-none absolute left-0 top-[43%] z-[1] h-auto w-[26%] -translate-x-1/2 md:w-[60%]"
      />
    </section>
  );
}
