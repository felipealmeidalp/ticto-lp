import Image from "next/image";
import { footer } from "@/config/lp2/footer";

/**
 * Rodapé da LP2 (fundo preto). Desktop = 3 colunas (Figma 8311:1876);
 * mobile = coluna única centralizada com conteúdo próprio (Figma "footer mobile").
 */
export function Footer() {
  return (
    <footer className="w-full bg-black">
      <FooterDesktop />
      <FooterMobile />
    </footer>
  );
}

/* ----------------------------- DESKTOP ----------------------------- */

function FooterDesktop() {
  return (
    <div className="mx-auto hidden w-full max-w-[1440px] px-[112px] py-20 lg:block">
      {/* linha superior: 3 colunas iguais (384px cada) */}
      <div className="flex gap-8 border-b border-white/10 pb-8">
        {/* coluna 1 — logo + tagline + social */}
        <div className="flex flex-1 flex-col gap-8">
          <img src="/images/lp2/footer-logo.svg" alt="Ticto" className="h-14 w-auto self-start" />
          <p className="font-tomato text-[16px] leading-[1.5] tracking-[-0.011em] text-[#D9D9D9]">
            {footer.tagline}
          </p>
          <ul className="flex flex-wrap gap-4">
            {footer.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 transition-colors hover:bg-white/5"
                >
                  <img src={s.icon} alt="" aria-hidden className="h-[22px] w-[22px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* coluna 2 — Páginas */}
        <div className="flex flex-1 flex-col gap-8">
          <h3 className="font-tomato text-[16px] font-bold leading-[1.5] tracking-[-0.011em] text-white">
            {footer.pages.title}
          </h3>
          <nav className="flex flex-col">
            {footer.pages.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border-b border-white/10 py-4 font-tomato text-[16px] leading-[1.5] tracking-[-0.011em] text-white"
              >
                {link.label}
                {link.arrow && (
                  <img src="/images/lp2/arrow-narrow-right.svg" alt="" aria-hidden className="h-[14px] w-[14px]" />
                )}
              </a>
            ))}
          </nav>
        </div>

        {/* coluna 3 — app */}
        <div className="flex flex-1 flex-col gap-8">
          <h3 className="font-tomato text-[16px] font-bold leading-[1.5] tracking-[-0.011em] text-white">
            {footer.app.title}
          </h3>
          <div className="flex gap-4">
            {footer.app.badges.map((b, i) => (
              <AppBadge key={b.label} badge={b} apple={i === 1} className="flex-1" />
            ))}
          </div>
          <CtaButton label={footer.app.cta} />
        </div>
      </div>

      {/* linha inferior: copyright + selos + legal */}
      <div className="mt-8 flex items-center justify-between">
        <p className="font-sans text-[14px] leading-[1.5] tracking-[-0.011em] text-[#D9D9D9]">
          {footer.copyright}
        </p>
        <div className="flex items-center gap-6">
          {footer.seals.map((seal) => (
            <Image key={seal.label} src={seal.src} alt={seal.label} width={seal.width} height={seal.height} className="h-11 w-auto" />
          ))}
        </div>
        <a
          href={footer.legalHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-[14px] leading-[1.5] tracking-[-0.011em] text-[#D9D9D9] underline"
        >
          {footer.legal}
        </a>
      </div>
    </div>
  );
}

/* ------------------------------ MOBILE ----------------------------- */

function FooterMobile() {
  return (
    <div className="flex flex-col items-center gap-8 px-6 pb-12 pt-8 text-center lg:hidden">
      <img src="/images/lp2/footer-logo.svg" alt="Ticto" className="h-8 w-auto" />
      <p className="font-tomato text-[14px] leading-[1.5] tracking-[-0.011em] text-[#D9D9D9]">
        {footer.tagline}
      </p>

      {/* menu (links centralizados, borda inferior) */}
      <nav className="flex w-full flex-col">
        {footer.pages.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border-b border-white/10 py-4 font-tomato text-[16px] leading-[1.5] tracking-[-0.011em] text-white"
          >
            {link.label}
            {link.arrow && (
              <img src="/images/lp2/arrow-narrow-right.svg" alt="" aria-hidden className="h-[14px] w-[14px]" />
            )}
          </a>
        ))}
      </nav>

      <CtaButton label={footer.app.ctaMobile} className="w-full" />

      {/* badges (preenchem a largura) */}
      <div className="flex w-full gap-4">
        {footer.app.badges.map((b, i) => (
          <AppBadge key={b.label} badge={b} apple={i === 1} className="flex-1" />
        ))}
      </div>

      {/* social — 6 ícones 42×42 */}
      <ul className="flex w-full justify-between">
        {footer.social.map((s) => (
          <li key={s.label}>
            <a
              href="#"
              aria-label={s.label}
              className="flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-white/20 transition-colors hover:bg-white/5"
            >
              <img src={s.icon} alt="" aria-hidden className="h-[22px] w-[22px]" />
            </a>
          </li>
        ))}
      </ul>

      {/* selos empilhados */}
      <div className="flex flex-col items-center gap-6">
        {footer.seals.map((seal) => (
          <Image key={seal.label} src={seal.src} alt={seal.label} width={seal.width} height={seal.height} className="h-11 w-auto" />
        ))}
      </div>

      <p className="font-sans text-[14px] leading-[1.5] tracking-[-0.011em] text-[#D9D9D9]">
        {footer.copyright}
      </p>
      <a
        href={footer.legalHref}
        target="_blank"
        rel="noopener noreferrer"
        className="font-tomato text-[14px] leading-[1.5] tracking-[-0.011em] text-white"
      >
        {footer.legal}
      </a>
    </div>
  );
}

/* --------------------------- compartilhados ------------------------ */

function AppBadge({
  badge,
  apple,
  className = "",
}: {
  badge: { label: string; icon: string; href: string };
  apple: boolean;
  className?: string;
}) {
  return (
    <a
      href={badge.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={badge.label}
      className={`flex h-14 items-center justify-center rounded-full border border-white/20 ${
        apple ? "px-[30px]" : "px-[22px]"
      } ${className}`}
    >
      <img src={badge.icon} alt="" aria-hidden className={apple ? "h-[28px] w-auto" : "h-[29px] w-auto"} />
    </a>
  );
}

function CtaButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a
      href="#"
      className={`block rounded-[32px] bg-[linear-gradient(125deg,#FF9C2B_0%,#FF2689_46%,#9747FF_100%)] p-[2px] ${className}`}
    >
      <span className="flex items-center justify-between rounded-[30px] bg-black px-6 py-4 font-tomato text-[16px] font-bold leading-[1.5] tracking-[-0.011em] text-white">
        {label}
        <img src="/images/lp2/footer-arrow.svg" alt="" aria-hidden className="h-6 w-6" />
      </span>
    </a>
  );
}
