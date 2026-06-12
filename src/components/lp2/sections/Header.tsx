import Image from "next/image";

/**
 * Topo da LP2: logo Ticto + divisória vertical + logo do evento Ebulição.
 * (Figma: image 320 = Ticto 153×44, divisória 1×32, image 321 = Ebulição 197×52.)
 */
export function Header() {
  return (
    <header className="flex items-center pt-8 lg:pt-[55px]">
      <Image
        src="/images/lp2/header-logo-left.png"
        alt="Ticto"
        width={153}
        height={44}
        priority
        className="h-[33px] w-auto lg:h-11"
      />
      <span className="mx-[34px] h-6 w-px bg-white/20 lg:mx-[45px] lg:h-8" aria-hidden />
      <Image
        src="/images/lp2/header-logo-right.png"
        alt="Ebulição por Rafa Prado"
        width={197}
        height={52}
        priority
        className="h-[39px] w-auto lg:h-[52px]"
      />
    </header>
  );
}
