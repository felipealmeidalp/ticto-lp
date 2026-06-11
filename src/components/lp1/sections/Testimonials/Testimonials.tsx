"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { CTAButton } from "@/components/lp1/ui";
import { event } from "@/config/lp1/event";
import { testimonials, type Testimonial } from "@/config/lp1/testimonials";

/** Botão de play (círculo translúcido + triângulo) sobreposto à thumbnail. */
function PlayIcon() {
  return (
    <svg
      className="h-16 w-16 text-white opacity-90"
      fill="currentColor"
      viewBox="0 0 84 84"
      aria-hidden
    >
      <circle cx="42" cy="42" r="42" fill="#000" opacity="0.6" />
      <polygon points="34,27 60,42 34,57" fill="#fff" />
    </svg>
  );
}

/** Card de depoimento: thumbnail clicável (abre o vídeo) + nome, cargo e citação. */
function TestimonialCard({
  testimonial,
  onPlay,
}: {
  testimonial: Testimonial;
  onPlay: () => void;
}) {
  return (
    <div className="flex w-full flex-col gap-8 overflow-hidden rounded-xl border border-[#424242] bg-[#0D0D0D] pb-8 md:flex-1">
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Assistir ao depoimento de ${testimonial.name}`}
        className="relative h-[176px] w-full cursor-pointer"
      >
        <Image
          src={testimonial.thumb}
          alt={`Capa do vídeo de ${testimonial.name}`}
          fill
          sizes="(min-width: 768px) 25vw, 340px"
          className="object-cover"
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <PlayIcon />
        </span>
      </button>

      <div className="flex flex-col px-6">
        <h3 className="mb-1.5 font-tomato text-2xl font-bold leading-tight text-[#f7f7f7]">
          {testimonial.name}
        </h3>
        <span className="font-sans text-[15px] font-normal leading-tight text-muted">
          {testimonial.role}
        </span>
        <div className="my-8 h-px w-full bg-[#424242]" />
        <p className="font-sans text-[15px] font-normal leading-tight text-muted md:text-[20px]">
          {testimonial.quote}
        </p>
      </div>
    </div>
  );
}

/**
 * Card de depoimento — variante MOBILE (carrossel). Mesmo conteúdo do desktop,
 * mas com o estilo do original no mobile: fundo `white/5`, padding interno
 * `px-[24px] py-[32px]`, título 20px e citação 23px. Largura fixa pro snap.
 */
function TestimonialCardMobile({
  testimonial,
  onPlay,
}: {
  testimonial: Testimonial;
  onPlay: () => void;
}) {
  return (
    <div className="w-[85vw] min-w-[85vw] max-w-[340px] flex-shrink-0 snap-start overflow-hidden rounded-xl border border-[#424242] bg-white/5 backdrop-blur-[670px]">
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Assistir ao depoimento de ${testimonial.name}`}
        className="relative h-[178px] w-full cursor-pointer"
      >
        <Image
          src={testimonial.thumb}
          alt={`Capa do vídeo de ${testimonial.name}`}
          fill
          sizes="340px"
          className="object-cover"
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <PlayIcon />
        </span>
      </button>

      <div className="flex flex-col px-[24px] py-[32px]">
        <h3 className="mb-1.5 font-tomato text-[20px] font-bold leading-tight text-[#f7f7f7]">
          {testimonial.name}
        </h3>
        <span className="font-sans text-[15px] font-normal leading-tight text-muted">
          {testimonial.role}
        </span>
        <div className="my-8 h-px w-full bg-[#424242]" />
        <p className="font-sans text-[23px] font-normal leading-tight text-muted">
          {testimonial.quote}
        </p>
      </div>
    </div>
  );
}

/** Popup com o player do YouTube. Fecha no backdrop, no X ou com Esc. */
function VideoModal({
  testimonial,
  onClose,
}: {
  testimonial: Testimonial;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal
      aria-label={`Depoimento de ${testimonial.name}`}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
    >
      <div
        className="relative w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${testimonial.videoId}?autoplay=1`}
            title={`Depoimento de ${testimonial.name}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Seção Depoimentos: título com destaque em gradiente, 4 cards de vídeo (cada um
 * abre um popup com o vídeo do YouTube) e CTA. Container fiel ao original
 * (largura cheia + px-96 no desktop). Fundo vem do wrapper compartilhado (palco).
 */
export function Testimonials() {
  const [active, setActive] = useState<Testimonial | null>(null);

  return (
    <section id="depoimentos" className="py-[42px] md:py-[92px]">
      <div className="mx-auto flex w-full max-w-[1520px] flex-col items-center gap-[42px] px-6 md:gap-[64px] md:px-24">
        <h2 className="max-w-[340px] text-center font-tomato text-[23px] font-bold leading-[115%] text-white md:max-w-[556px] md:text-[36px] md:leading-[46px]">
          Conheça{" "}
          <span className="text-gradient-cta">
            algumas das histórias de Outliers
          </span>{" "}
          que já passaram pelo nosso evento
        </h2>

        {/* Mobile: carrossel horizontal com snap (full-bleed). */}
        <div className="relative z-10 -mx-6 w-screen px-4 md:hidden">
          <div className="flex snap-x snap-mandatory space-x-4 overflow-x-auto pb-7 pt-2 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {testimonials.map((testimonial) => (
              <TestimonialCardMobile
                key={testimonial.name}
                testimonial={testimonial}
                onPlay={() => setActive(testimonial)}
              />
            ))}
          </div>
        </div>

        {/* Desktop: grid de 4 colunas (inalterado). */}
        <div className="hidden w-full gap-5 md:flex md:flex-row md:justify-between">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              onPlay={() => setActive(testimonial)}
            />
          ))}
        </div>

        <CTAButton href={event.ticketsHref}>{event.hero.cta}</CTAButton>
      </div>

      {active ? (
        <VideoModal testimonial={active} onClose={() => setActive(null)} />
      ) : null}
    </section>
  );
}
