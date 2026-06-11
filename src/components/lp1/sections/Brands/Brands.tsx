import Image from "next/image";

import { apoio, cobertura, realizacao } from "@/config/lp1/brands";

/**
 * Seção Marcas / Patrocinadores: título centralizado + fileiras de logos
 * ("Realização: Ticto" e "Apoio: ..."), separadas por divisórias sutis.
 *
 * A fileira de cobertura de imprensa fica oculta (como no original), mas a
 * divisória abaixo da fileira de Apoio permanece visível.
 */
export function Brands() {
  return (
    <section
      id="marcas"
      className="flex flex-col items-center gap-16 overflow-hidden bg-black py-10 md:py-24"
    >
      <div className="mx-auto flex w-full max-w-[1520px] flex-col items-center gap-[72px] px-6 md:px-24">
        <h2 className="w-full max-w-[25ch] text-center font-tomato text-[23px] font-bold leading-[115%] text-[#F7F7F7] md:text-[36px] md:leading-[46px]">
          Grandes marcas estarão no{" "}
          <span className="text-gradient-cta">Outlier Experience 2025</span>
        </h2>

        {/* `flex gap` em vez de `space-y`: no Tailwind v4 o `space-y` aplica
            margin-bottom em `:not(:last-child)`, e como o último filho é o bloco
            de Cobertura oculto (`hidden`), o último `<hr>` ganharia 42px extras
            (a seção ficava 42px mais alta que o original). Com flex gap o filho
            `display:none` não vira item e não gera espaço. */}
        <div className="flex w-full flex-col gap-[42px]">
          {/* Realização */}
          <div className="flex items-center justify-center gap-[21px]">
            <strong className="text-[#d9d9d9]">Realização:</strong>
            <Image
              src={realizacao.logo}
              alt={`Logo ${realizacao.name}`}
              width={realizacao.width}
              height={realizacao.height}
            />
          </div>

          <hr className="border-white/10" />

          {/* Apoio */}
          <div className="flex w-full flex-col items-center justify-between gap-5 px-[29px] md:px-0 lg:flex-row lg:gap-0">
            <strong className="text-[#d9d9d9]">Apoio:</strong>
            <div className="flex w-full max-w-[1006px] flex-row flex-wrap items-center justify-between gap-y-[42px] md:gap-[37px]">
              {apoio.map((brand) => (
                <Image
                  key={brand.name}
                  src={brand.logo}
                  alt={`Logo ${brand.name}`}
                  width={brand.width}
                  height={brand.height}
                  className={brand.mobileClass}
                />
              ))}
            </div>
          </div>

          <hr className="border-white/10" />

          {/* Cobertura de imprensa — oculta no original (mantida por fidelidade) */}
          <div className="hidden items-center justify-between gap-5 lg:flex-row lg:gap-0">
            <strong className="text-[#d9d9d9]">Cobertura:</strong>
            <div className="flex flex-row flex-wrap items-center justify-center gap-[42px] md:gap-[37px]">
              {cobertura.map((brand) => (
                <Image
                  key={brand.name}
                  src={brand.logo}
                  alt={`Logo ${brand.name}`}
                  width={brand.width}
                  height={brand.height}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
