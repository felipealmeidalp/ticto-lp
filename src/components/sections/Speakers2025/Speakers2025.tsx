import Image from "next/image";

import { Button, Container, SectionLabel } from "@/components/ui";
import { event } from "@/config/event";
import { speakers2025 } from "@/config/speakers";

/**
 * Seção Palestrantes 2025: label + título (com "Outlier XP 2025" em gradiente),
 * grid de cards (foto com nome/descrição sobrepostos) e CTA final.
 *
 * Desktop: 3 colunas, última linha centralizada (8 cards → 3 + 3 + 2).
 * Mobile: carrossel de scroll horizontal.
 */
export function Speakers2025() {
  return (
    <section id="palestrantes" className="bg-black py-12 md:py-[92px]">
      <Container>
        <div className="flex flex-col items-center gap-3 text-center">
          <SectionLabel>Palestrantes</SectionLabel>
          <h2 className="font-tomato text-[26px] font-bold leading-[1.2] text-white md:text-[36px] md:leading-[46px]">
            Veja quem já confirmou
            <br className="hidden md:block" /> presença no{" "}
            <span className="text-gradient-cta">Outlier XP 2025</span>
          </h2>
        </div>

        <div className="mt-10 flex gap-4 overflow-x-auto pb-4 md:mt-14 md:flex-wrap md:justify-center md:gap-8 md:overflow-visible md:pb-0">
          {speakers2025.map((speaker) => (
            <article
              key={speaker.name}
              className="relative h-[200px] w-[151px] shrink-0 overflow-hidden rounded-[5px] md:h-[361px] md:w-[calc((100%-4rem)/3)]"
            >
              <Image
                src={speaker.image}
                alt={speaker.name}
                fill
                sizes="(min-width: 768px) 33vw, 151px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 md:p-6">
                <h3 className="font-tomato text-base font-bold leading-tight text-white md:text-[24px]">
                  {speaker.name}
                </h3>
                <p className="font-sans text-xs leading-snug text-muted md:text-base">
                  {speaker.role}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center md:mt-14">
          <Button href={event.ticketsHref} variant="cta">
            {event.hero.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}
