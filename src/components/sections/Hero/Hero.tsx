import Image from "next/image";

import { Button, Container } from "@/components/ui";
import { event } from "@/config/event";

/** Ícone de calendário (meta do hero), herda a cor via `currentColor`. */
function CalendarIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="shrink-0 text-primary"
    >
      <rect
        x="3"
        y="4.5"
        width="18"
        height="16.5"
        rx="3"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M3 9.5h18M8 2.5v4M16 2.5v4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Ícone de localização (meta do hero), herda a cor via `currentColor`. */
function LocationIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="shrink-0 text-primary"
    >
      <path
        d="M12 21.5s7-5.686 7-11a7 7 0 1 0-14 0c0 5.314 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10.5" r="2.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/**
 * Hero da LP: fundo com glow laranja (imagem) + foto dos palestrantes à direita.
 * Conteúdo (título, headline, CTA e meta) alinhado à esquerda no desktop.
 */
export function Hero() {
  const { hero, ticketsHref } = event;

  return (
    <section className="relative isolate overflow-hidden bg-black bg-[url('/images/out25_newhero_mob.avif')] bg-cover bg-top bg-no-repeat md:bg-[url('/images/out25-new-bghero.avif')]">
      {/* Foto dos palestrantes — sobreposta à direita (somente desktop).
          A máscara esfumaça a borda esquerda para fundir com o fundo escuro. */}
      <Image
        src="/images/out25-hero-ef.webp"
        alt=""
        aria-hidden
        width={1100}
        height={1100}
        priority
        className="pointer-events-none absolute right-0 top-0 z-0 hidden h-full w-auto select-none object-cover object-right [mask-image:linear-gradient(to_right,transparent_0%,#000_30%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,#000_30%)] md:block"
      />

      {/* Leve escurecimento à esquerda para legibilidade do texto */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/60 via-black/15 to-transparent" />

      <Container className="relative z-10 flex min-h-[720px] flex-col items-start justify-center gap-8 pb-[40px] pt-[120px] md:min-h-[780px] md:pb-[56px] md:pt-[140px]">
        <div className="flex max-w-[541px] flex-col gap-6">
          <h1 className="font-tomato text-[28px] font-bold leading-[1.15] text-white md:text-[30px]">
            {hero.title}
          </h1>
          <p className="max-w-[480px] text-justify font-sans text-base leading-[1.4] text-muted md:text-lg">
            {hero.description}
          </p>
        </div>

        <Button
          href={ticketsHref}
          variant="cta"
          className="px-10 py-4 text-lg md:text-xl"
        >
          {hero.cta}
        </Button>

        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-3 font-sans text-base text-white md:text-lg">
            <CalendarIcon />
            {hero.date}
          </p>
          <p className="flex items-center gap-3 font-sans text-base text-white md:text-lg">
            <LocationIcon />
            {hero.location}
          </p>
        </div>
      </Container>
    </section>
  );
}
