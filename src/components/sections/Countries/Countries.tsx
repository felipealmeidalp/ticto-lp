import Image from "next/image";

import { countries } from "@/config/countries";

/**
 * Seção "Pessoas de mais de 12 países...": fundo com a Terra vista do espaço,
 * título centralizado em 3 linhas e a fileira de 12 bandeiras circulares.
 *
 * O fundo (out25-bg-countries_small.webp, 1920×894) é ancorado no topo; a curva
 * da Terra ocupa a parte de baixo da seção.
 *
 * Sem `overflow-hidden` de propósito: o vetor decorativo "2" (translúcido) é
 * posicionado em `top-[43%]` e transborda a base da seção, cruzando para a
 * próxima seção (Ingressos) — exatamente como no original.
 */
export function Countries() {
  return (
    <section className="relative bg-black">
      {/* Fundo: Terra vista do espaço */}
      <Image
        src="/images/out25-bg-countries_small.webp"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="z-0 object-cover object-top"
        priority={false}
      />

      {/* Degradê na base: dissolve a Terra em preto p/ fundir com a próxima seção. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-2/5 bg-gradient-to-b from-transparent to-black" />

      {/* Vetor decorativo "2" translúcido — metade fica fora da tela à esquerda
          (-translate-x-1/2) e ele transborda p/ a próxima seção. */}
      <Image
        src="/images/vetor-countries-tickets.webp"
        alt=""
        aria-hidden
        width={998}
        height={998}
        className="pointer-events-none absolute left-0 top-[43%] z-[1] h-auto w-[26%] -translate-x-1/2 md:w-[60%]"
      />

      {/* Conteúdo */}
      <div className="relative z-10 flex min-h-[520px] flex-col items-center px-6 pt-16 md:min-h-[820px] md:pt-24">
        <h2 className="text-center font-tomato text-[26px] font-bold leading-[1.25] text-white md:text-[36px] md:leading-[46px]">
          Pessoas de mais de
          <br />
          12 países vieram na primeira
          <br />
          edição do Outlier XP
        </h2>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-2.5 md:mt-10 md:gap-3">
          {countries.map((country) => (
            <li key={country.name}>
              <Image
                src={country.flag}
                alt={country.name}
                title={country.name}
                width={60}
                height={60}
                className="h-10 w-10 md:h-[60px] md:w-[60px]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
