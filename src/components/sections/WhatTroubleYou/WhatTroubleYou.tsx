import Image from "next/image";

import { Container } from "@/components/ui";

/** Ícone de play (triângulo) do botão do vídeo. */
function PlayIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className="ml-1"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

/**
 * Seção "O que te trouxe até aqui...": título centralizado com destaque em
 * gradiente, parágrafo de apoio e, abaixo, o player de vídeo.
 *
 * Não há link/embed nem thumbnail do vídeo na referência (docs/lp1-doc.md),
 * então o vídeo é renderizado como um placeholder on-brand, pronto para receber
 * um embed real (YouTube/Vimeo) no lugar do <button>.
 */
export function WhatTroubleYou() {
  return (
    <section id="intro" className="bg-black py-12 md:py-[92px]">
      <Container className="flex flex-col items-center">
        <div className="flex max-w-[640px] flex-col items-center gap-5 text-center">
          <h2 className="font-tomato text-[26px] font-bold leading-[1.2] text-white md:text-[36px] md:leading-[46px]">
            O que te trouxe até aqui não vai funcionar{" "}
            <span className="text-gradient-cta">nos próximos anos</span>
          </h2>
          <p className="max-w-[460px] font-sans text-base leading-relaxed text-muted md:text-lg">
            A nova era começou silenciosamente — e só quem estiver no{" "}
            <br className="hidden md:block" />
            OutlierXP vai saber como lucrar com ela.
          </p>
        </div>

        {/* Player de vídeo (placeholder) */}
        <button
          type="button"
          aria-label="Assistir ao vídeo de apresentação"
          className="group relative mt-12 block aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-[#0d0d0d] md:mt-[140px]"
        >
          {/* Profundidade: gradiente diagonal + glow laranja + vinheta */}
          <span className="absolute inset-0 bg-gradient-to-br from-[#1c1c1c] via-[#0d0d0d] to-black" />
          <span className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,124,18,0.14),transparent_60%)]" />
          <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.65))]" />

          {/* Logo Outlier esmaecido (como no collage original) */}
          <Image
            src="/images/brands/logo.svg"
            alt=""
            aria-hidden
            width={160}
            height={40}
            className="absolute bottom-6 left-1/2 w-[110px] -translate-x-1/2 opacity-15 md:bottom-10 md:w-[160px]"
          />

          {/* Botão de play */}
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 md:h-[88px] md:w-[88px]">
            <PlayIcon />
          </span>
        </button>
      </Container>
    </section>
  );
}
