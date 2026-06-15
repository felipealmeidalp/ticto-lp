"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { YayFormsModal } from "@/components/forms/YayFormsModal";
import { SectionLabel } from "@/components/ui";
import { lp1Form } from "@/config/lp1/forms";
import { tickets, type Benefit, type Ticket } from "@/config/lp1/pricing";
import { cn } from "@/lib/utils";

/** Gradientes das bordas dos benefícios em destaque. */
const HIGHLIGHT_GRADIENT: Record<NonNullable<Benefit["highlight"]>, string> = {
  gold: "linear-gradient(to right, #F3DEA9 0%, #FFFFFF 49%, #B9A86A 100%)",
  orange: "linear-gradient(to right, #FF7C12, #FF052B)",
};

/**
 * Selo verde com check branco que precede cada benefício. Tamanho base 26px
 * (viewBox 26) nos pills normais e 24px (viewBox 25) nos destacados. Igual ao
 * original, NÃO é `shrink-0`: em pills de texto longo o flex encolhe o ícone
 * (~23px, mantendo o círculo via preserveAspectRatio) — por isso o texto fica
 * num `<div flex>` com `flex-basis: fit-content`, replicando o comportamento.
 */
function CheckIcon({
  size = 26,
  viewBox = "0 0 26 26",
}: {
  size?: number;
  viewBox?: string;
}) {
  return (
    <svg width={size} height={size} viewBox={viewBox} fill="none" aria-hidden>
      <path
        d="M13.0012 25.4613C6.12193 25.4538 0.547105 19.8789 0.539551 12.9997V12.7505C0.676543 5.90225 6.31499 0.44833 13.164 0.539205C20.013 0.63008 25.5048 6.23167 25.46 13.0811C25.4152 19.9306 19.8508 25.4599 13.0012 25.4613Z"
        fill="#16DD7C"
      />
      <path
        d="M7.09814 13.9183L10.8545 17.5912L18.9039 9.7207"
        stroke="white"
        strokeWidth="2.6235"
      />
    </svg>
  );
}

/**
 * Item de benefício (pill com check verde). Quando em destaque, a borda vira um
 * gradiente: o gradiente fica no <li> e o conteúdo num <div> com `m-px` por cima
 * de um fundo #1A1A1A, revelando 1px de gradiente ao redor.
 */
function BenefitItem({ benefit }: { benefit: Benefit }) {
  // Base sem padding (cada variante tem o seu, igual ao original).
  const base =
    "flex flex-row items-center gap-2 rounded-full font-sans text-[14px] font-medium tracking-[-0.16px] text-white md:text-[16px]";

  if (benefit.highlight) {
    // Pill em destaque: padding menor (py-8/px-14/pl-12) → fica mais baixo.
    return (
      <li
        className="relative w-full rounded-full"
        style={{ background: HIGHLIGHT_GRADIENT[benefit.highlight] }}
      >
        <div
          className={cn(
            base,
            "m-px bg-[#1A1A1A] px-[14px] py-[8px] md:pl-[12px] md:pr-4",
          )}
        >
          <CheckIcon size={24} viewBox="0 0 25 25" />
          <div className="flex" style={{ flexBasis: "fit-content" }}>
            {benefit.text}
          </div>
        </div>
      </li>
    );
  }

  return (
    <li
      className={cn(
        base,
        "w-full border border-[#fafafa]/10 bg-[#fafafa]/5 px-3 py-[10px] md:pl-[14px] md:pr-4",
      )}
    >
      <CheckIcon />
      <div className="flex" style={{ flexBasis: "fit-content" }}>
        {benefit.text}
      </div>
    </li>
  );
}

/**
 * Botão de compra do lote (rodapé do card). Réplica fiel do original: gradiente
 * laranja→vermelho sem borda, `rounded-[82.67px]`, seta ↗ (up-right) sempre
 * visível com stroke branco→preto no hover, e transição de cores de 150ms
 * (hover → fundo branco, texto neutral-900). Sem atribuição: o checkout real
 * entraria aqui.
 */
function BuyButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex w-full items-center justify-center gap-2 rounded-[82.67px] bg-gradient-cta px-4 py-4 text-center font-tomato text-[15px] font-bold leading-none text-white transition-colors duration-150 hover:bg-white hover:bg-none hover:text-neutral-900 md:px-6 md:text-lg md:leading-7"
    >
      Garantir meu ingresso
      <svg width="24" height="25" viewBox="0 0 24 25" fill="none" aria-hidden>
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
    </button>
  );
}

/** Card de um ingresso (cabeçalho + imagem + descrição + benefícios + rodapé). */
function PricingCard({
  ticket,
  onBuy,
}: {
  ticket: Ticket;
  onBuy: () => void;
}) {
  return (
    <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#fafafa]/10 bg-[#fafafa]/5 pb-[30px]">
      {/* Cabeçalho colorido: nome + badge de lote */}
      <div
        className={cn(
          "flex items-center justify-between px-6 py-8 text-white",
          ticket.headerClass,
        )}
      >
        <h3
          className={cn(
            "font-tomato text-[18px] font-bold uppercase leading-[33.58px] md:text-[20px]",
            ticket.nameStyle === "gold" &&
              "bg-gradient-to-r from-[#F3DEA9] via-white to-[#B9A86A] bg-clip-text text-transparent",
          )}
        >
          {ticket.name}
        </h3>
        <span className="rounded-[209px] border border-white px-4 py-1.5 font-sans text-xs font-bold uppercase leading-normal tracking-[0.6px] text-white">
          {ticket.badge}
        </span>
      </div>

      {/* Imagem: foto full-width (Backstage) ou mapa SVG centralizado (VIP/Start) */}
      <Image
        src={ticket.image}
        alt={ticket.name}
        width={ticket.imageWidth}
        height={ticket.imageHeight}
        className={cn(
          "m-auto h-auto",
          ticket.imageType === "photo" ? "w-full" : "mt-5 w-auto",
        )}
      />

      {/* Descrição curta */}
      <div className="px-[9px] py-5 md:px-8">
        <p className="text-center font-sans text-[14px] leading-[135%] text-muted">
          {ticket.description}
        </p>
      </div>

      {/* Lista de benefícios */}
      <div className="border-y border-white/10 px-[9px] py-5 md:px-[30px]">
        <ul className="flex w-full flex-col items-start gap-4">
          {ticket.benefits.map((benefit) => (
            <BenefitItem key={benefit.text} benefit={benefit} />
          ))}
        </ul>
      </div>

      {/* Rodapé: preço (só Backstage) + CTA */}
      <div className="flex flex-col gap-6 px-[9px] py-5 md:px-8">
        {ticket.price ? (
          <div className="flex flex-col items-center gap-2 text-center font-tomato text-white">
            <span className="text-[20px] font-bold uppercase leading-[120%]">
              {ticket.price.label}
            </span>
            <span className="text-[38px] font-bold uppercase leading-[125%]">
              {ticket.price.value}
            </span>
            <span className="font-sans text-[16px] leading-[120%]">
              {ticket.price.installments}
            </span>
          </div>
        ) : null}

        <BuyButton onClick={onBuy} />
      </div>
    </div>
  );
}

/**
 * Seção Ingressos: label + título e os 3 cards (Backstage, VIP, Start).
 * Fundo transparente de propósito — o vetor "2" da seção dos países transborda
 * por baixo; `z-10` mantém o conteúdo acima dele.
 */
export function Pricing() {
  const [formOpen, setFormOpen] = useState(false);
  // Categoria do card que abriu o form — vira o param `ingresso` no submit.
  const [selectedTicket, setSelectedTicket] = useState<Ticket["key"] | null>(
    null,
  );

  // `extraParams` estável (memoizado) pra não re-disparar o efeito de URL do
  // modal a cada render. Sai apenas quando muda o ingresso selecionado.
  const extraParams = useMemo(
    () => (selectedTicket ? { ingresso: selectedTicket } : undefined),
    [selectedTicket],
  );

  return (
    <section id="ingressos" className="relative z-10 py-[74px] md:pb-36">
      <div className="mx-auto flex w-full max-w-[1520px] flex-col items-center gap-16 px-6 md:px-24">
        <div className="flex flex-col items-center gap-5">
          <SectionLabel>Ingressos</SectionLabel>
          <h2 className="w-full text-center font-tomato text-[24px] font-bold leading-[115%] text-secondary md:max-w-[30ch] md:text-[36px] md:leading-[46px]">
            Garanta o seu ingresso do Outlier Experience 2025
          </h2>
        </div>

        <div className="mx-auto grid w-full max-w-[1174px] grid-cols-1 items-start gap-8 md:grid-cols-3">
          {tickets.map((ticket) => (
            <PricingCard
              key={ticket.key}
              ticket={ticket}
              onBuy={() => {
                setSelectedTicket(ticket.key);
                setFormOpen(true);
              }}
            />
          ))}
        </div>
      </div>

      <YayFormsModal
        widgetId={lp1Form.yayFormsWidgetId}
        open={formOpen}
        onClose={() => setFormOpen(false)}
        transitiveSearchParams={lp1Form.transitiveSearchParams}
        extraParams={extraParams}
        onSubmit={() => {
          const ticket = tickets.find((t) => t.key === selectedTicket);
          if (!ticket) return;
          // Espera 2s (deixa a tela de obrigado aparecer) e manda pro checkout.
          window.setTimeout(() => {
            window.location.href = ticket.checkoutUrl;
          }, 2000);
        }}
      />
    </section>
  );
}
