import { Container } from "@/components/ui";
import { event } from "@/config/event";

/** Stops laranja→vermelho usados nos gradientes dos ícones. */
function GradStops() {
  return (
    <>
      <stop stopColor="#F97F1C" />
      <stop offset="1" stopColor="#FF052B" />
    </>
  );
}

/**
 * Ícone de calendário (meta do hero). Réplica EXATA do original: cada traço tem
 * seu próprio gradiente em `userSpaceOnUse`, nas mesmas coordenadas — o que dá o
 * degradê laranja→vermelho contínuo no ícone inteiro.
 */
function CalendarIcon() {
  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 25 25"
      fill="none"
      aria-hidden
      className="shrink-0"
    >
      <path
        d="M3.28711 9.59473H18.2871"
        stroke="url(#heroCal0)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.8731 18.5947H5.28711C4.18211 18.5947 3.28711 17.6997 3.28711 16.5947V6.59473C3.28711 5.48973 4.18211 4.59473 5.28711 4.59473H16.2871C17.3921 4.59473 18.2871 5.48973 18.2871 6.59473V14.1807C18.2871 14.4457 18.1821 14.7007 17.9941 14.8877L14.5801 18.3017C14.3921 18.4897 14.1381 18.5947 13.8731 18.5947Z"
        stroke="url(#heroCal1)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.2871 18.5947V14.5947C13.2871 14.0427 13.7351 13.5947 14.2871 13.5947H18.2871"
        stroke="url(#heroCal2)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.2871 3.59473V5.59473"
        stroke="url(#heroCal3)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.28711 3.59473V5.59473"
        stroke="url(#heroCal4)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.2871 9.59473V19.5947C21.2871 20.6997 20.3921 21.5947 19.2871 21.5947H8.28711"
        stroke="url(#heroCal5)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="heroCal0" x1="0.390445" y1="8.89473" x2="3.52592" y2="2.62857" gradientUnits="userSpaceOnUse">
          <GradStops />
        </linearGradient>
        <linearGradient id="heroCal1" x1="0.390445" y1="1.7948" x2="15.736" y2="-0.395738" gradientUnits="userSpaceOnUse">
          <GradStops />
        </linearGradient>
        <linearGradient id="heroCal2" x1="12.3216" y1="12.5948" x2="17.4499" y2="11.9115" gradientUnits="userSpaceOnUse">
          <GradStops />
        </linearGradient>
        <linearGradient id="heroCal3" x1="13.594" y1="3.19474" x2="14.6333" y2="3.12551" gradientUnits="userSpaceOnUse">
          <GradStops />
        </linearGradient>
        <linearGradient id="heroCal4" x1="6.594" y1="3.19474" x2="7.63327" y2="3.12551" gradientUnits="userSpaceOnUse">
          <GradStops />
        </linearGradient>
        <linearGradient id="heroCal5" x1="5.77667" y1="7.19479" x2="19.0702" y2="5.27609" gradientUnits="userSpaceOnUse">
          <GradStops />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Ícone de localização (meta do hero). Réplica EXATA do original (viewBox 25×25),
 * com os dois traços em gradiente `userSpaceOnUse`.
 */
function LocationIcon() {
  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 25 25"
      fill="none"
      aria-hidden
      className="shrink-0"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.2871 13.5947V13.5947C10.6301 13.5947 9.28711 12.2517 9.28711 10.5947V10.5947C9.28711 8.93773 10.6301 7.59473 12.2871 7.59473V7.59473C13.9441 7.59473 15.2871 8.93773 15.2871 10.5947V10.5947C15.2871 12.2517 13.9441 13.5947 12.2871 13.5947Z"
        stroke="url(#heroLoc0)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.2871 21.5947C12.2871 21.5947 5.28711 15.8447 5.28711 10.5947C5.28711 6.72873 8.42111 3.59473 12.2871 3.59473C16.1531 3.59473 19.2871 6.72873 19.2871 10.5947C19.2871 15.8447 12.2871 21.5947 12.2871 21.5947Z"
        stroke="url(#heroLoc1)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="heroLoc0" x1="8.12844" y1="6.39476" x2="14.2825" y2="5.57485" gradientUnits="userSpaceOnUse">
          <GradStops />
        </linearGradient>
        <linearGradient id="heroLoc1" x1="2.58356" y1="-0.00518062" x2="17.0426" y2="-1.50349" gradientUnits="userSpaceOnUse">
          <GradStops />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Seta diagonal (↗) do CTA do hero — só aparece no mobile (md:hidden). */
function ArrowIcon() {
  return (
    <svg
      width="24"
      height="25"
      viewBox="0 0 24 25"
      fill="none"
      aria-hidden
      className="transition-all duration-700 group-hover:inline group-hover:opacity-100 md:hidden md:opacity-0"
    >
      <path
        d="M16.95 7.42969L7.05005 17.2466"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 7.38086L16.95 7.42945L17 14.3221"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Hero da LP. O fundo (`out25-new-bghero.avif`, 1920×810) já traz os palestrantes
 * e o glow embutidos: é renderizado como `background-image` em largura fixa de
 * 1920px, ancorado no topo — exatamente como no original (sem `cover`, sem imagem
 * sobreposta, sem overlay). O conteúdo é empurrado para baixo via `pt` e alinhado
 * à esquerda no desktop, sobre a área escura do fundo.
 */
export function Hero() {
  const { hero, ticketsHref } = event;

  return (
    <section className="relative bg-[url('/images/out25_newhero_mob.avif')] bg-[length:100%_auto] bg-top bg-no-repeat pb-[33px] pt-[376px] text-white md:h-[761px] md:bg-[url('/images/out25-new-bghero.avif')] md:bg-[length:1920px_auto] md:pb-0 md:pt-[247px] min-[1920px]:bg-cover">
      <Container className="flex flex-col items-center gap-16 md:items-start">
        <div className="z-10 flex flex-col items-center gap-[42px] md:max-w-[541px] md:items-start md:gap-[20px]">
          {/* Título + parágrafo */}
          <div className="order-1 flex flex-col gap-[24px] text-center md:pb-[20px] md:text-left">
            <h1 className="max-w-[295px] font-tomato text-[26px] font-bold leading-[115%] md:max-w-full md:text-[30px]">
              {hero.title}
            </h1>
            <p className="hidden text-justify font-sans text-[16px] leading-[140%] md:block md:max-w-[572px] md:text-[18px]">
              {hero.description}
            </p>
          </div>

          {/* CTA */}
          <a
            href={ticketsHref}
            className="order-3 flex max-w-[360px] items-center md:order-2 md:w-full"
          >
            <button
              type="button"
              className="group inline-flex w-full max-w-[300px] items-center justify-center gap-2 overflow-hidden rounded-[1000px] border border-[#FF7D12] bg-gradient-cta px-4 py-4 text-center font-tomato text-[20px] font-bold text-white shadow-[0px_4px_7px_0px_rgba(0,0,0,0.10)] transition-all duration-1000 ease-in-out hover:border-white hover:bg-white hover:bg-none hover:text-black md:max-w-[360px] md:px-6 md:text-[24px]"
            >
              <span className="inline-block font-sans transition-transform duration-700 md:group-hover:-translate-x-1">
                {hero.cta}
              </span>
              <ArrowIcon />
            </button>
          </a>

          {/* Data + local */}
          <div className="order-3 flex flex-col gap-[11px]">
            <div className="flex flex-row gap-[8px] py-[6px]">
              <CalendarIcon />
              <span className="font-medium leading-[125%] text-[16px] md:text-[18px]">
                {hero.date}
              </span>
            </div>
            <div className="flex flex-row gap-[8px] py-[6px]">
              <LocationIcon />
              <span className="font-medium leading-[125%] text-[16px] md:text-[18px]">
                {hero.location}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
