"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { Button } from "@/components/ui";
import { event } from "@/config/event";
import { testimonials, type Testimonial } from "@/config/testimonials";

/** Card de depoimento: thumbnail clicável (abre o vídeo) + nome, cargo e citação. */
function TestimonialCard({
  testimonial,
  onPlay,
}: {
  testimonial: Testimonial;
  onPlay: () => void;
}) {
  return (
    <article className="flex w-[280px] shrink-0 flex-col overflow-hidden rounded-xl border border-[#424242] bg-[#0d0d0d] md:w-auto">
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Assistir ao depoimento de ${testimonial.name}`}
        className="group relative aspect-video w-full cursor-pointer"
      >
        <Image
          src={testimonial.thumb}
          alt={testimonial.name}
          fill
          sizes="(min-width: 768px) 25vw, 280px"
          className="object-cover"
        />
        <span className="absolute inset-0 grid place-items-center bg-black/10 transition-colors duration-200 group-hover:bg-black/30">
          <Image
            src="/images/out25_play.svg"
            alt=""
            aria-hidden
            width={60}
            height={60}
            className="h-[60px] w-[60px] transition-transform duration-300 group-hover:scale-110"
          />
        </span>
      </button>

      <div className="flex flex-col gap-7 p-6 pb-8">
        <div className="flex flex-col gap-1">
          <h3 className="font-tomato text-xl font-bold text-white md:text-[24px]">
            {testimonial.name}
          </h3>
          <p className="font-sans text-sm text-muted md:text-base">
            {testimonial.role}
          </p>
        </div>
        <div className="h-0.5 w-full bg-white/15" />
        <p className="font-sans text-base leading-relaxed text-white md:text-lg">
          {testimonial.quote}
        </p>
      </div>
    </article>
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
 * Seção Depoimentos: título com destaques em laranja/vermelho, 4 cards de vídeo
 * (cada um abre um popup com o vídeo do YouTube) e CTA.
 */
export function Testimonials() {
  const [active, setActive] = useState<Testimonial | null>(null);

  return (
    <section id="depoimentos" className="py-12 md:py-[92px]">
      <div className="mx-auto w-full max-w-[1450px] px-6 md:px-12">
        <h2 className="mx-auto max-w-[720px] text-center font-tomato text-[26px] font-bold leading-[1.2] text-white md:text-[36px] md:leading-[46px]">
          Conheça{" "}
          <span className="text-primary">algumas das</span>
          <br className="hidden md:block" />
          <span className="text-primary-end">histórias de Outliers</span> que já
          <br className="hidden md:block" />
          passaram pelo nosso evento
        </h2>

        <div className="mt-10 flex gap-4 overflow-x-auto pb-4 md:mt-14 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:pb-0">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              onPlay={() => setActive(testimonial)}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center md:mt-14">
          <Button href={event.ticketsHref} variant="cta">
            {event.hero.cta}
          </Button>
        </div>
      </div>

      {active ? (
        <VideoModal testimonial={active} onClose={() => setActive(null)} />
      ) : null}
    </section>
  );
}
