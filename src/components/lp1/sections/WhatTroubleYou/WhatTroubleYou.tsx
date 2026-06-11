import { Container } from "@/components/ui";
import { CTAButton } from "@/components/lp1/ui";

import { VideoPlayer } from "./VideoPlayer";

/**
 * Seção "O que te trouxe até aqui...": título centralizado com destaque em
 * gradiente, parágrafo de apoio e, abaixo, o player de vídeo.
 *
 * Réplica fiel do original: a própria <section> é o flex column que centraliza
 * os blocos. O player (`VideoPlayer`) é um embed do YouTube com play-on-click —
 * preview mudo no desktop / thumb no mobile, e o player real (com som) ao clicar.
 */
export function WhatTroubleYou() {
  return (
    <section
      id="intro"
      className="relative flex flex-col items-center gap-[20px] overflow-hidden bg-black py-10 md:gap-0 md:pb-0 md:pt-[92px]"
    >
      <Container className="flex flex-col items-center gap-5">
        <h2 className="w-full max-w-[23ch] text-center font-tomato text-[24px] font-bold leading-[115%] text-secondary md:text-[36px] md:leading-[46px]">
          O que te trouxe até aqui não vai funcionar{" "}
          <span className="text-gradient-cta">nos próximos anos</span>
        </h2>
        <p className="max-w-[541px] text-center font-sans text-[16px] leading-[140%] text-white md:text-[18px]">
          A nova era começou silenciosamente — e só quem estiver no OutlierXP
          vai saber como lucrar com ela.
        </p>
      </Container>

      {/* Player de vídeo (play-on-click) — ver VideoPlayer. */}
      <VideoPlayer />

      {/* CTA exclusivo do mobile (no desktop o vídeo já basta): aparece logo
          abaixo do player, igual ao original (`block md:hidden`). O `w-fit`
          sobrescreve o `w-full` da base do CTAButton — o <a> encolhe pro tamanho
          do botão e a section (`items-center`) centraliza, como no original. */}
      <CTAButton className="flex w-auto md:hidden">Garantir meu ingresso</CTAButton>
    </section>
  );
}
