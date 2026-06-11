"use client";

import * as Accordion from "@radix-ui/react-accordion";

import { faqItems } from "@/config/lp1/faq";
import { cn } from "@/lib/utils";

const WHATSAPP_HREF =
  "https://wa.me/5519920050596?text=Quero%20mais%20informa%C3%A7%C3%B5es%20sobre%20o%20Outlier%20XP";

/**
 * Keyframes da abertura/fechamento do accordion embutidos no componente.
 * Mantidos fora do `@theme` de propósito: keyframes ali não eram emitidos pelo
 * Turbopack em dev. Usam as variáveis de altura que o Radix injeta no Content.
 */
const FAQ_CSS = `
.faq-content[data-state="open"] { animation: faq-accordion-down 200ms ease-out; }
.faq-content[data-state="closed"] { animation: faq-accordion-up 200ms ease-out; }
@keyframes faq-accordion-down {
  from { height: 0; }
  to { height: var(--radix-accordion-content-height); }
}
@keyframes faq-accordion-up {
  from { height: var(--radix-accordion-content-height); }
  to { height: 0; }
}
`;

/** Chevron (seta para baixo) que gira 180° quando o item está aberto. */
function ChevronDownIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0 transition-transform duration-200"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** Ícone do WhatsApp (segue a cor do texto via currentColor). */
function WhatsappIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="21"
      height="20"
      viewBox="0 0 21 20"
      fill="none"
      aria-hidden
    >
      <path
        d="M6.29343 17.191C7.52676 17.916 8.96842 18.3327 10.5101 18.3327C15.1101 18.3327 18.8434 14.5993 18.8434 9.99935C18.8434 5.39935 15.1101 1.66602 10.5101 1.66602C5.91009 1.66602 2.17676 5.39935 2.17676 9.99935C2.17676 11.516 2.58511 12.941 3.29345 14.166L2.17676 18.3327L6.29343 17.191Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.6761 12.6414C14.6761 12.7914 14.6428 12.9497 14.5678 13.0997C14.4928 13.2497 14.4011 13.3914 14.2845 13.5247C14.0761 13.7497 13.8511 13.9164 13.6011 14.0164C13.3511 14.1247 13.0761 14.1747 12.7844 14.1747C12.3594 14.1747 11.9011 14.0747 11.4261 13.8664C10.9428 13.6581 10.4678 13.3831 9.99278 13.0414C9.50944 12.6914 9.05943 12.2997 8.6261 11.8747C8.19277 11.4414 7.80946 10.9831 7.45946 10.5081C7.1178 10.0331 6.84276 9.55806 6.64276 9.08306C6.44276 8.60806 6.34277 8.14974 6.34277 7.71641C6.34277 7.43307 6.39277 7.15807 6.49277 6.90807C6.59277 6.64974 6.75111 6.41641 6.97611 6.20807C7.24278 5.94141 7.53443 5.81641 7.84276 5.81641C7.95943 5.81641 8.07613 5.8414 8.18446 5.8914C8.29279 5.9414 8.39276 6.0164 8.46776 6.12474L9.43446 7.49139C9.50946 7.59972 9.56775 7.69139 9.60108 7.78306C9.64275 7.87473 9.65942 7.95806 9.65942 8.04139C9.65942 8.14139 9.6261 8.24141 9.56777 8.3414C9.50944 8.4414 9.43446 8.54139 9.33446 8.64139L9.01779 8.97472C8.96779 9.02472 8.95111 9.07473 8.95111 9.1414C8.95111 9.17473 8.95946 9.20806 8.96779 9.24139C8.98446 9.27473 8.99278 9.29973 9.00111 9.32473C9.07611 9.4664 9.20942 9.64139 9.39275 9.85805C9.58442 10.0747 9.78445 10.2997 10.0011 10.5164C10.2261 10.7414 10.4428 10.9414 10.6678 11.1331C10.8844 11.3164 11.0678 11.4414 11.2095 11.5164C11.2345 11.5247 11.2594 11.5414 11.2844 11.5497C11.3178 11.5664 11.3511 11.5664 11.3928 11.5664C11.4678 11.5664 11.5178 11.5414 11.5678 11.4914L11.8845 11.1747C11.9928 11.0664 12.0928 10.9914 12.1844 10.9414C12.2844 10.8831 12.3761 10.8497 12.4844 10.8497C12.5678 10.8497 12.6511 10.8664 12.7428 10.9081C12.8344 10.9497 12.9345 10.9997 13.0345 11.0747L14.4178 12.0581C14.5261 12.1331 14.6011 12.2247 14.6511 12.3247C14.6511 12.4247 14.6761 12.5247 14.6761 12.6414Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeMiterlimit="10"
      />
    </svg>
  );
}

/** CTA "Fale com a gente" (gradiente + ícone do WhatsApp). */
function TalkButton({ className }: { className?: string }) {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("block w-full max-w-[300px]", className)}
    >
      <button className="flex w-full flex-row items-center justify-center gap-[7px] rounded-full border-2 border-[#FF7D12] bg-gradient-cta px-4 py-4 font-tomato text-sm font-bold leading-tight text-white shadow-[0px_4px_7px_0px_rgba(0,0,0,0.10)] transition-colors hover:border-black hover:bg-white hover:bg-none hover:text-black md:px-6 md:text-lg md:leading-7">
        Fale com a gente
        <WhatsappIcon />
      </button>
    </a>
  );
}

/**
 * Seção FAQ: única seção de fundo branco. À esquerda, badge + título + CTA
 * (desktop); à direita, o accordion com 8 perguntas. No mobile o CTA vai para
 * o fim, centralizado.
 */
export function FAQ() {
  return (
    <section id="faq" className="bg-white py-10 md:py-[144px]">
      <style>{FAQ_CSS}</style>

      <div className="mx-auto flex w-full max-w-[1520px] flex-col gap-10 px-6 md:gap-[144px] md:px-24">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          {/* Coluna esquerda */}
          <div className="flex flex-col items-start gap-2.5">
            <div className="inline-flex items-center justify-center gap-2.5 rounded-[209px] border border-[#070707]/10 bg-[#070707]/5 px-4 py-1.5">
              <span className="font-sans text-xs font-bold uppercase leading-[18px] tracking-[0.3px] text-primary">
                FAQ
              </span>
            </div>
            <h2 className="font-tomato text-[35px] font-bold leading-[42.09px] text-[#111111] md:mb-[75px]">
              Perguntas frequentes
            </h2>
            <TalkButton className="hidden md:block" />
          </div>

          {/* Coluna direita: accordion */}
          <div className="w-full space-y-10 lg:max-w-[592px]">
            <Accordion.Root
              type="single"
              collapsible
              className="w-full font-sans text-[18px]"
            >
              {faqItems.map((item, i) => (
                <Accordion.Item
                  key={item.question}
                  value={`item-${i}`}
                  className="border-b"
                >
                  <Accordion.Header className="flex">
                    <Accordion.Trigger className="flex flex-1 items-center justify-between py-8 text-left leading-[22.4px] tracking-[-0.16px] text-gray-900 transition-all [&[data-state=open]>svg]:rotate-180">
                      {item.question}
                      <ChevronDownIcon />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="faq-content overflow-hidden text-sm">
                    <div className="space-y-4 pb-4 pt-0 font-sans text-[16px] leading-relaxed text-gray-700">
                      {item.answer}
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>

        {/* CTA no mobile (vai para o fim, centralizado) */}
        <div className="flex w-full justify-center md:hidden">
          <TalkButton />
        </div>
      </div>
    </section>
  );
}
