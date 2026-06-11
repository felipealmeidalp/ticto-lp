import Image from "next/image";

import { Button, SectionLabel } from "@/components/ui";
import { tickets, type Benefit, type Ticket } from "@/config/pricing";
import { cn } from "@/lib/utils";

/** Gradientes das bordas dos benefícios em destaque. */
const HIGHLIGHT_GRADIENT: Record<NonNullable<Benefit["highlight"]>, string> = {
  gold: "linear-gradient(to right, #F3DEA9 0%, #FFFFFF 49%, #B9A86A 100%)",
  orange: "linear-gradient(to right, #FF7C12, #FF052B)",
};

/** Selo verde com check branco que precede cada benefício. */
function CheckIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden
      className="shrink-0"
    >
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
  const row =
    "flex flex-row items-center gap-2 rounded-full px-3 py-[10px] font-sans text-[14px] font-medium tracking-[-0.16px] text-white md:pl-[14px] md:pr-4 md:text-[16px]";

  if (benefit.highlight) {
    return (
      <li
        className="relative w-full rounded-full"
        style={{ background: HIGHLIGHT_GRADIENT[benefit.highlight] }}
      >
        <div className={cn(row, "m-px bg-[#1A1A1A]")}>
          <CheckIcon />
          <span>{benefit.text}</span>
        </div>
      </li>
    );
  }

  return (
    <li className={cn(row, "w-full border border-white/10 bg-white/5")}>
      <CheckIcon />
      <span>{benefit.text}</span>
    </li>
  );
}

/** Card de um ingresso (cabeçalho + imagem + descrição + benefícios + rodapé). */
function PricingCard({ ticket }: { ticket: Ticket }) {
  return (
    <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/10 bg-white/5 pb-[30px]">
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

        {/* Botão de compra do lote: sem atribuição (checkout real entraria aqui). */}
        <Button
          type="button"
          variant="cta"
          size="card"
          arrow="always"
          className="w-full"
        >
          Garantir meu ingresso
        </Button>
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
  return (
    <section id="ingressos" className="relative z-10 py-12 md:py-[92px]">
      <div className="mx-auto w-full max-w-[1270px] px-6 md:px-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <SectionLabel>Ingressos</SectionLabel>
          <h2 className="max-w-[600px] font-tomato text-[26px] font-bold leading-[1.2] text-white md:text-[36px] md:leading-[46px]">
            Garanta o seu ingresso do Outlier Experience 2025
          </h2>
        </div>

        <div className="mt-10 flex flex-col gap-6 md:mt-14 md:flex-row md:items-start md:gap-8">
          {tickets.map((ticket) => (
            <PricingCard key={ticket.key} ticket={ticket} />
          ))}
        </div>
      </div>
    </section>
  );
}
