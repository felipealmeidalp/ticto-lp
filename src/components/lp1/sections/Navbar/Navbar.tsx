import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui";
import { event } from "@/config/lp1/event";
import { navLinks } from "@/config/lp1/navigation";

import { MobileMenu } from "./MobileMenu";

/**
 * Navbar do topo: posicionada de forma absoluta e transparente sobre o hero.
 * Logo à esquerda, links de navegação ao centro e CTA laranja à direita.
 *
 * O container NÃO usa `items-center` (igual ao original): os itens esticam
 * (stretch) até a altura do logo, e cada um centraliza o próprio conteúdo. Isso
 * dá ao botão CTA — que tem largura fixa de 242px e sem padding — a mesma altura
 * do logo, exatamente como na referência.
 */
export function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <Container className="flex justify-between pt-8 md:pt-14">
        <Link href="/lp1" aria-label={event.name}>
          <Image
            src="/images/brands/logo.svg"
            alt={event.name}
            width={176}
            height={43}
            priority
            className="h-auto w-[122px] md:w-[203px]"
          />
        </Link>

        {/* Menu mobile (hambúrguer + drawer): visível só abaixo de `md`. */}
        <MobileMenu />

        <nav className="hidden items-center gap-[38px] md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-tomato text-lg font-medium tracking-wide text-white transition-colors hover:text-white/80"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA: largura FIXA de 242px (w-full + max-w) e sem padding — igual ao
            original; a altura vem do stretch do container (= altura do logo). */}
        <a
          href={event.ticketsHref}
          className="group hidden w-full max-w-[242px] items-center justify-center rounded-[1000px] border border-[#FF7D12] bg-gradient-cta text-center font-tomato text-base font-bold leading-tight text-white shadow-[0px_4px_7px_0px_rgba(0,0,0,0.10)] transition-all duration-150 ease-in-out hover:border-white hover:bg-white hover:bg-none hover:text-black md:inline-flex md:text-lg"
        >
          {event.hero.cta}
        </a>
      </Container>
    </header>
  );
}
