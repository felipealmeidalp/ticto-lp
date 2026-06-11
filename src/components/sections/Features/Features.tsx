import Image from "next/image";

import { CTAButton } from "@/components/ui";
import { event } from "@/config/event";
import { features } from "@/config/features";

/**
 * Seção "O Outlier Experience é o melhor caminho para você que...":
 * título com destaque em gradiente, 4 cards de público-alvo e CTA.
 *
 * Container fiel ao original: largura cheia com `px-96` no desktop (sem
 * max-width) → conteúdo de ~1248px em telas de 1440. O "orbe" (esfera + glow +
 * ícone) já vem embutido na própria imagem 128×128, por isso o <Image> é
 * renderizado direto, sem wrapper. Fundo vem do wrapper compartilhado (palco).
 */
export function Features() {
  return (
    <section className="py-[42px] text-white md:py-[92px]">
      <div className="mx-auto flex w-full max-w-[1520px] flex-col items-center gap-[42px] px-6 md:gap-[64px] md:px-24">
        <h2 className="text-center font-tomato text-[24px] font-bold leading-[115%] md:max-w-[588px] md:text-[36px] md:leading-[46px]">
          O <span className="text-gradient-cta">Outlier Experience</span> é o
          melhor caminho para você que...
        </h2>

        <div className="flex w-full flex-col gap-6 md:flex-row">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex w-full flex-col items-center gap-[20px] rounded-[15px] border border-[#424242] bg-white/5 p-6 md:w-1/4"
            >
              <Image
                src={feature.icon}
                alt=""
                aria-hidden
                width={128}
                height={128}
              />
              <p className="text-center font-sans text-[16px] font-normal md:text-[18px]">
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
