import Image from "next/image";

import { Container, SectionLabel } from "@/components/ui";
import { CTAButton } from "@/components/lp1/ui";
import { event } from "@/config/lp1/event";
import { speakers2025 } from "@/config/lp1/speakers";

/** Gradiente que escurece a base do card atrás do nome/descrição. */
const CARD_TEXT_GRADIENT =
  "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 64%, rgba(0,0,0,1) 100%)";

/**
 * Seção Palestrantes 2025: label + título (com "Outlier XP 2025" em gradiente),
 * grid de cards quadrados (361×361 no desktop) com foto e nome/descrição na base
 * e CTA final. Réplica fiel do original: o único escurecimento é o gradiente do
 * bloco de texto (não há overlay sobre a foto inteira).
 */
export function Speakers2025() {
  return (
    <section
      id="palestrantes"
      className="flex flex-col items-center overflow-hidden py-10 md:pb-[61px] md:pt-[92px]"
    >
      <Container className="flex flex-col items-center gap-[42px] md:gap-[64px]">
        <div className="flex flex-col items-center gap-[20px]">
          <SectionLabel>Palestrantes</SectionLabel>
          <h2 className="w-full max-w-[23ch] text-center font-tomato text-[24px] font-bold leading-[115%] text-secondary md:text-[36px] md:leading-[46px]">
            Veja quem já confirmou presença no{" "}
            <span className="text-gradient-cta">Outlier XP 2025</span>
          </h2>
        </div>

        <div className="flex max-w-[1160px] flex-wrap items-center justify-center gap-x-[8px] gap-y-[3px] md:gap-x-[38px] md:gap-y-[6px]">
          {speakers2025.map((speaker) => (
            <div
              key={speaker.name}
              className="relative flex w-full max-w-[151px] flex-col rounded-[5px] md:h-[361px] md:max-w-[361px]"
            >
              <div className="h-full w-full rounded-[5px]">
                <Image
                  src={speaker.image}
                  alt={speaker.name}
                  width={361}
                  height={361}
                  className="h-full w-full object-cover"
                />
              </div>
              <div
                className="absolute bottom-0 left-0 flex flex-col gap-[5px] px-[14px] py-[14px] md:gap-[19px] md:px-[25px] md:py-[37px]"
                style={{ background: CARD_TEXT_GRADIENT }}
              >
                <h3 className="font-tomato text-[14px] font-bold leading-normal text-secondary md:text-[24px]">
                  {speaker.name}
                </h3>
                <p className="font-sans text-[9px] font-normal leading-snug text-muted md:text-[15px]">
                  {speaker.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        <CTAButton>{event.hero.cta}</CTAButton>
      </Container>
    </section>
  );
}
