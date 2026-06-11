import Image from "next/image";
import Link from "next/link";

import { Button, Container } from "@/components/ui";
import { event } from "@/config/event";
import { navLinks } from "@/config/navigation";

/**
 * Navbar do topo: posicionada de forma absoluta e transparente sobre o hero.
 * Logo à esquerda, links de navegação ao centro e CTA laranja à direita.
 */
export function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <Container className="flex items-center justify-between pt-8 md:pt-14">
        <Link href="/lp1" aria-label={event.name}>
          <Image
            src="/images/brands/logo.svg"
            alt={event.name}
            width={151}
            height={40}
            priority
            className="h-7 w-auto md:h-9"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-lg font-medium text-white transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button
          href={event.ticketsHref}
          variant="cta"
          size="sm"
          arrow={false}
          className="hidden md:inline-flex"
        >
          {event.hero.cta}
        </Button>
      </Container>
    </header>
  );
}
