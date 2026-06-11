"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";

import { event } from "@/config/lp1/event";
import { navLinks } from "@/config/lp1/navigation";

/**
 * Keyframes do drawer embutidas no componente (mesmo motivo do FAQ: keyframes no
 * `@theme` não eram emitidos pelo Turbopack em dev). Replicam o original: overlay
 * em fade e painel deslizando da esquerda — abertura 500ms, fechamento 300ms.
 */
const MENU_CSS = `
.menu-overlay[data-state="open"] { animation: menu-fade-in 500ms ease; }
.menu-overlay[data-state="closed"] { animation: menu-fade-out 300ms ease; }
.menu-panel[data-state="open"] { animation: menu-slide-in 500ms ease-in-out; }
.menu-panel[data-state="closed"] { animation: menu-slide-out 300ms ease-in-out; }
@keyframes menu-fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes menu-fade-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes menu-slide-in { from { transform: translateX(-100%); } to { transform: translateX(0); } }
@keyframes menu-slide-out { from { transform: translateX(0); } to { transform: translateX(-100%); } }
`;

/**
 * Menu mobile (drawer): gatilho hambúrguer visível só abaixo de `md` e o painel
 * lateral branco que desliza da esquerda. Reproduz o sheet Radix/Dialog do
 * original — links verticais centralizados, CTA no fim e a logo preta no rodapé.
 */
export function MobileMenu() {
  return (
    <Dialog.Root>
      {/* Keyframes SEMPRE montadas (fora do Portal). Se ficassem dentro do
          `Dialog.Portal`, ao fechar o Portal desmonta e leva o `<style>` junto:
          a animação de saída é cancelada, o `animationend` nunca dispara e o
          `Presence` do Radix fica preso (o painel não desmonta = menu infechável). */}
      <style>{MENU_CSS}</style>

      {/* Gatilho: só o ícone aparece no mobile; o "MENU" fica oculto (igual ao
          original, onde o span é `hidden md:block` dentro de um wrapper md:hidden). */}
      <div className="md:hidden">
        <Dialog.Trigger className="flex items-center gap-4 font-sans text-sm font-normal leading-tight tracking-[4.06px] text-white">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M3 12.2161H21M3 6.21606H21M3 18.2161H21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="hidden md:block">MENU</span>
        </Dialog.Trigger>
      </div>

      <Dialog.Portal>
        <Dialog.Overlay className="menu-overlay fixed inset-0 z-50 bg-black/80" />
        {/* Ao fechar, o Radix devolve o foco ao gatilho (no topo do header), o que
            faz o navegador rolar de volta ao topo logo após o link ter levado à
            seção. Prevenir o auto-focus mantém a navegação pra âncora sem o pulo. */}
        <Dialog.Content
          onCloseAutoFocus={(e) => e.preventDefault()}
          className="menu-panel fixed inset-y-0 left-0 z-50 h-screen w-full max-w-[644px] border-r border-black/10 bg-white shadow-lg"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>

          <div className="relative flex h-full w-full flex-col px-6 py-[18px]">
            {/* Logo preta ancorada no rodapé, centralizada. */}
            <Image
              src="/images/brands/logo-black.svg"
              alt={event.name}
              width={173}
              height={32}
              className="absolute bottom-16 left-1/2 h-auto w-[131px] -translate-x-1/2 md:w-[173px]"
            />

            {/* Botão fechar (X) no topo-direito. */}
            <div className="absolute right-6 top-6">
              <Dialog.Close className="text-black" aria-label="Fechar menu">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M18 18.004L6 6.00403"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Dialog.Close>
            </div>

            {/* Lista de navegação centralizada verticalmente. */}
            <nav className="my-auto w-full py-8">
              <ul className="flex w-full flex-col items-center gap-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Dialog.Close asChild>
                      <a
                        href={link.href}
                        className="text-center font-sans text-xl font-bold leading-relaxed text-black hover:text-black/70"
                      >
                        {link.label}
                      </a>
                    </Dialog.Close>
                  </li>
                ))}
                <li className="mt-6">
                  <Dialog.Close asChild>
                    <a href={event.ticketsHref}>
                      <button className="group inline-flex max-w-[300px] items-center justify-center gap-2 rounded-[1000px] border border-[#FF7D12] bg-gradient-cta px-4 py-4 text-center font-tomato text-[20px] font-bold text-white shadow-[0px_4px_7px_0px_rgba(0,0,0,0.10)] transition-colors duration-150 ease-in-out hover:border-white hover:bg-white hover:bg-none hover:text-black md:max-w-[360px] md:px-6 md:text-[24px]">
                        {event.hero.cta}
                      </button>
                    </a>
                  </Dialog.Close>
                </li>
              </ul>
            </nav>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
