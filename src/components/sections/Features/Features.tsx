import Image from "next/image";

import { Button } from "@/components/ui";
import { event } from "@/config/event";
import { features } from "@/config/features";

/**
 * Seção "O Outlier Experience é o melhor caminho para você que...":
 * título com destaque em gradiente, 4 cards de público-alvo e CTA.
 *
 * Obs.: o "orbe" (esfera de vidro + glow laranja + ícone) já vem embutido na
 * própria imagem 128×128 — por isso o <Image> é renderizado direto, sem wrapper.
 */
export function Features() {
  return (
    <section className="py-12 md:py-[92px]">
      <div className="mx-auto w-full max-w-[1450px] px-6 md:px-12">
        <h2 className="mx-auto max-w-[760px] text-center font-tomato text-[26px] font-bold leading-[1.2] text-white md:text-[36px] md:leading-[46px]">
          O <span className="text-gradient-cta">Outlier Experience</span> é o
          melhor
          <br className="hidden md:block" /> caminho para você que...
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-14 md:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-5 rounded-[15px] border border-[#424242] bg-white/5 p-6 text-center"
            >
              <Image
                src={feature.icon}
                alt=""
                aria-hidden
                width={128}
                height={128}
              />
              <p className="font-sans text-[18px] font-normal text-white">
                {feature.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center md:mt-14">
          <Button href={event.ticketsHref} variant="cta">
            {event.hero.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
