import Image from "next/image";

import { Button, Container, SectionLabel } from "@/components/ui";
import {
  speakers2024Bottom,
  speakers2024Top,
  type Speaker2024,
} from "@/config/speakers2024";

/** Card individual de palestrante (largura fixa, não encolhe no flex). */
function SpeakerCard({ speaker }: { speaker: Speaker2024 }) {
  return (
    <div className="flex w-[180px] shrink-0 flex-col gap-3 overflow-hidden rounded-xl border border-[#424242] bg-white/5 pb-3 backdrop-blur-[670px] md:w-[350px] md:gap-8 md:pb-8">
      <div className="h-32 w-full bg-[#424242] md:h-60">
        <Image
          src={speaker.photo}
          alt={speaker.name}
          width={350}
          height={240}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-2.5 px-3 md:px-8">
        <h3 className="font-tomato text-sm font-bold leading-normal text-[#F7F7F7] md:text-[24px]">
          {speaker.name}
        </h3>
        <p className="font-sans text-xs font-normal leading-snug text-muted md:text-[15px]">
          {speaker.bio}
        </p>
      </div>
    </div>
  );
}

/**
 * Keyframes + pausa-no-hover embutidos no próprio componente (via <style>).
 * Mantemos isso fora do pipeline do Tailwind/Turbopack de propósito: keyframes
 * declarados no `@theme` não eram emitidos pelo Turbopack em dev (só no build de
 * produção). Inline garante o mesmo comportamento em dev e prod.
 */
const MARQUEE_CSS = `
@keyframes out-marquee-left {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes out-marquee-right {
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
}
.out-marquee:hover .out-marquee-track { animation-play-state: paused; }
`;

/**
 * Uma fileira do carrossel: o conteúdo é duplicado e a faixa anda em loop
 * infinito, pausando no hover. Deslocar 50% completa exatamente um ciclo (a
 * lista está duplicada), por isso o loop é perfeitamente contínuo.
 */
function MarqueeRow({
  speakers,
  direction,
}: {
  speakers: Speaker2024[];
  direction: "left" | "right";
}) {
  const animation = `out-marquee-${direction} 70s linear infinite`;

  return (
    <div className="out-marquee relative w-full overflow-hidden">
      <div className="out-marquee-track flex w-max gap-3 md:gap-5" style={{ animation }}>
        {[...speakers, ...speakers].map((speaker, i) => (
          <SpeakerCard key={`${speaker.name}-${i}`} speaker={speaker} />
        ))}
      </div>
    </div>
  );
}

/**
 * Seção Palestrantes 2024: dois carrosséis infinitos (o de cima corre para a
 * esquerda, o de baixo para a direita) e um CTA para os ingressos.
 */
export function Speakers2024() {
  return (
    <section className="flex flex-col items-center gap-16 overflow-hidden bg-black py-10 md:py-24">
      <style>{MARQUEE_CSS}</style>

      <Container className="flex flex-col items-center gap-5">
        <SectionLabel>Palestrantes</SectionLabel>
        <h2 className="w-full max-w-[25ch] text-center font-tomato text-[23px] font-bold leading-[115%] text-[#F7F7F7] md:text-[36px] md:leading-[46px]">
          Veja quem já passou pelo palco do Outlier Experience
        </h2>
      </Container>

      <div className="flex w-full flex-col gap-5 md:gap-16">
        <MarqueeRow speakers={speakers2024Top} direction="left" />
        <MarqueeRow speakers={speakers2024Bottom} direction="right" />
      </div>

      <Button
        href="#ingressos"
        variant="cta"
        className="w-full max-w-[300px] md:max-w-[360px]"
      >
        Garantir meu ingresso
      </Button>
    </section>
  );
}
