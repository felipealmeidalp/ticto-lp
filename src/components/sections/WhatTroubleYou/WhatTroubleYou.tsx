import Image from "next/image";

import { Container, CTAButton } from "@/components/ui";

/**
 * Seção "O que te trouxe até aqui...": título centralizado com destaque em
 * gradiente, parágrafo de apoio e, abaixo, o player de vídeo.
 *
 * Réplica fiel do original: a própria <section> é o flex column que centraliza
 * os blocos. O vídeo é um embed real do YouTube (autoplay/mudo/sem controles),
 * coberto por um overlay escuro com o botão de play e por barras pretas no topo
 * e na base (efeito letterbox que esconde o chrome do player).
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

      {/* Player de vídeo: iframe do YouTube + overlay de play + barras letterbox */}
      <div className="relative z-10 flex h-[181px] w-[310px] max-w-[1162px] items-center justify-center overflow-hidden md:h-[740px] md:w-full">
        <iframe
          src="https://www.youtube.com/embed/fxBRZhmw_6o?autoplay=1&rel=0&mute=1&controls=0"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; modestbranding; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="hidden h-full w-full md:block"
        />

        {/* Overlay: escurecimento + botão de play (desktop) / thumb (mobile) */}
        <div className="absolute z-20 h-full w-full">
          <div className="absolute hidden h-full w-full items-center justify-center bg-black/50 md:flex">
            <Image
              src="/images/out25_play.svg"
              alt="Assistir ao vídeo"
              width={106}
              height={106}
            />
          </div>
          <Image
            src="/images/out25-bg-play.avif"
            alt="Assistir ao vídeo"
            width={310}
            height={181}
            className="absolute block h-full w-full object-cover md:hidden"
          />
        </div>

        {/* Barras pretas (letterbox) no topo e na base */}
        <div className="absolute left-0 top-0 z-20 h-[23px] w-full bg-black md:h-[100px]" />
        <div className="absolute bottom-0 left-0 z-20 h-[23px] w-full bg-black md:h-[100px]" />
      </div>

      {/* CTA exclusivo do mobile (no desktop o vídeo já basta): aparece logo
          abaixo do player, igual ao original (`block md:hidden`). O `w-fit`
          sobrescreve o `w-full` da base do CTAButton — o <a> encolhe pro tamanho
          do botão e a section (`items-center`) centraliza, como no original. */}
      <CTAButton className="flex w-auto md:hidden">Garantir meu ingresso</CTAButton>
    </section>
  );
}
