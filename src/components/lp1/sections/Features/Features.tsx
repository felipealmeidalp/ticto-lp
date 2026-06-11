import Image from "next/image";

import { CTAButton } from "@/components/lp1/ui";
import { event } from "@/config/lp1/event";
import { features } from "@/config/lp1/features";

/**
 * Seção "O Outlier Experience é o melhor caminho para você que...":
 * título com destaque em gradiente, 4 cards de público-alvo e CTA.
 *
 * Container fiel ao original: largura cheia com `px-96` no desktop (sem
 * max-width) → conteúdo de ~1248px em telas de 1440. O "orbe" (esfera + glow +
 * ícone) já vem embutido na própria imagem 128×128, por isso o <Image> é
 * renderizado direto, sem wrapper. Fundo vem do wrapper compartilhado (palco).
 *
 * Mobile vs desktop (igual ao original): no desktop os 4 cards ficam num grid
 * `md:flex-row` (w-1/4); no mobile viram um carrossel de scroll horizontal com
 * snap (full-bleed `w-screen -mx-6`). São dois blocos — `md:hidden` e
 * `hidden md:flex` — pra não tocar em nada do desktop.
 */
export function Features() {
  return (
    <section className="py-[42px] text-white md:py-[92px]">
      <div className="mx-auto flex w-full max-w-[1520px] flex-col items-center gap-[42px] px-6 md:gap-[64px] md:px-24">
        <h2 className="text-center font-tomato text-[24px] font-bold leading-[115%] md:max-w-[588px] md:text-[36px] md:leading-[46px]">
          O <span className="text-gradient-cta">Outlier Experience</span> é o
          melhor caminho para você que...
        </h2>

        {/* Mobile: carrossel horizontal com snap (full-bleed). */}
        <div className="relative z-10 -mx-6 w-screen px-4 md:hidden">
          <div className="flex snap-x snap-mandatory space-x-4 overflow-x-auto [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex h-[376px] w-[85vw] min-w-[85vw] max-w-[350px] flex-shrink-0 snap-start flex-col items-center gap-[20px] rounded-[15px] border border-[#424242] bg-white/5 px-[20px] pt-[30px]"
              >
                <Image
                  src={feature.icon}
                  alt=""
                  aria-hidden
                  width={128}
                  height={128}
                />
                <p className="text-center font-sans text-[16px] font-normal">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: grid de 4 colunas (inalterado). */}
        <div className="hidden w-full gap-6 md:flex md:flex-row">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex w-1/4 flex-col items-center gap-[20px] rounded-[15px] border border-[#424242] bg-white/5 p-6"
            >
              <Image
                src={feature.icon}
                alt=""
                aria-hidden
                width={128}
                height={128}
              />
              <p className="text-center font-sans text-[18px] font-normal">
                {feature.text}
              </p>
            </div>
          ))}
        </div>

        <CTAButton href={event.ticketsHref}>{event.hero.cta}</CTAButton>
      </div>
    </section>
  );
}
