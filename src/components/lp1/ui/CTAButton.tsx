import { event } from "@/config/lp1/event";
import { cn } from "@/lib/utils";

/**
 * Seta diagonal (↗) que aparece no hover dos CTAs grandes. Réplica do SVG do
 * original (viewBox 24×25). Fica escondida no desktop em repouso (`md:hidden`,
 * `opacity-0`) e surge no hover (`group-hover:inline`, `opacity-100`), com um
 * fade de 700ms. O traço é branco e vira preto no hover (acompanha o texto).
 */
function CTAArrow() {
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
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="group-hover:stroke-black"
      />
      <path
        d="M10 7.38086L16.95 7.42945L17 14.3221"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="group-hover:stroke-black"
      />
    </svg>
  );
}

type CTAButtonProps = {
  children: React.ReactNode;
  /** Destino do link (padrão: âncora dos ingressos). */
  href?: string;
  /** Mostra a seta ↗ no hover (padrão: true). A navbar usa o seu próprio CTA. */
  arrow?: boolean;
  /** Classes extras aplicadas ao `<a>` (largura, ordem no flex, etc.). */
  className?: string;
};

/**
 * CTA padrão "Garantir meu ingresso" usado no corpo das seções (Hero,
 * Palestrantes, Features, Depoimentos...). Gradiente laranja→vermelho com borda
 * `#FF7D12` e sombra; no hover fica branco com texto preto (transição de 150ms,
 * igual ao original) e a seta ↗ surge à direita enquanto o texto desliza 4px à
 * esquerda. Largura de 360px no desktop.
 */
export function CTAButton({
  children,
  href = event.ticketsHref,
  arrow = true,
  className,
}: CTAButtonProps) {
  return (
    <a
      href={href}
      className={cn("z-10 block w-full max-w-[360px] text-center", className)}
    >
      <button
        type="button"
        className="group inline-flex w-full max-w-[300px] items-center justify-center gap-2 overflow-hidden rounded-[1000px] border border-[#FF7D12] bg-gradient-cta px-4 py-4 text-center font-tomato text-[20px] font-bold text-white shadow-[0px_4px_7px_0px_rgba(0,0,0,0.10)] transition-all duration-150 ease-in-out hover:border-white hover:bg-white hover:bg-none hover:text-black md:max-w-[360px] md:px-6 md:text-[24px]"
      >
        <span className="inline-block font-sans transition-transform duration-700 md:group-hover:-translate-x-1">
          {children}
        </span>
        {arrow ? <CTAArrow /> : null}
      </button>
    </a>
  );
}
