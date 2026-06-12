import Image from "next/image";
import { cn } from "@/lib/utils";
import { hero } from "@/config/lp2/content";

/**
 * Coluna esquerda da LP2 (fundo escuro): badge, headline, prova social,
 * card do sorteio do iPhone 16 Pro, texto de patrocínio e os 3 passos.
 */
export function Hero({ className }: { className?: string }) {
  return (
    <div className={cn("flex w-full flex-col gap-8 lg:w-[624px]", className)}>
      {/* badge + headline + prova social (prova social some no mobile — Figma) */}
      <div className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-[18px] lg:gap-8">
          <span className="w-fit rounded-full border border-[#5BBED9]/[0.28] bg-[#5BBED9]/[0.08] px-5 py-2 font-tomato text-[9px] font-bold uppercase tracking-[0.05em] text-[#5BBED9] backdrop-blur-md lg:text-[14px]">
            {hero.badge}
          </span>
          <h1 className="font-tomato text-[28px] font-normal leading-[1.2] text-white lg:text-[32px]">
            {hero.headline}
          </h1>
        </div>
        <p className="hidden font-sans text-[16px] leading-[1.4] text-white lg:block">
          {hero.socialProof.before}
          <strong className="font-bold">{hero.socialProof.bold}</strong>
          {hero.socialProof.after}
        </p>
      </div>

      <IphoneCard />

      {/* patrocínio + regras */}
      <div className="flex flex-col gap-8">
        <p className="font-sans text-[16px] leading-[1.4] text-white">
          {hero.sponsor}
        </p>
        <div className="flex flex-col gap-2">
          <p className="font-sans text-[14px] leading-[1.6] text-white/50">
            {hero.rulesLabel}
          </p>
          <ol className="flex flex-col gap-3.5">
            {hero.steps.map((step, i) => (
              <li key={i} className="flex items-center gap-3.5">
                <span className="font-sans text-[16px] font-bold leading-[1.6] text-[#5BBED9]">
                  {i + 1}
                </span>
                <span className="h-1 w-1 shrink-0 bg-[#5BBED9]" aria-hidden />
                <span className="font-sans text-[16px] leading-[1.2] text-white">
                  {i === 0 ? (
                    <>
                      <span className="lg:hidden">{hero.step0Mobile}</span>
                      <span className="hidden lg:inline">{step}</span>
                    </>
                  ) : (
                    step
                  )}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/** Card de vidro do sorteio: texto à esquerda + iPhone 16 Pro à direita. */
function IphoneCard() {
  return (
    <div className="relative h-[117px] w-full max-w-[624px] overflow-hidden rounded-[4px] lg:h-[193px] lg:rounded-[8px]">
      {/* moldura/glass exata do Figma (fill branco 10% + borda azul gradiente) */}
      <img
        src="/images/lp2/card-bg.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      {/* texto — mobile 193×76 @(22,21) 16px · desktop 350×116 @(53,39) 24px.
          intro Regular branco + "iPhone 16 Pro" Bold #5BBED9 */}
      <p className="absolute left-[22px] top-[21px] w-[193px] font-tomato text-[16px] leading-[1.2] lg:left-[53px] lg:top-[39px] lg:w-[350px] lg:text-[24px]">
        <span className="font-normal text-white">{hero.iphoneCard.intro}</span>
        <br />
        <span className="font-bold text-[#5BBED9]">{hero.iphoneCard.highlight}</span>
      </p>
      {/* iPhone — mobile box 83×100 @(231,17) · desktop 158×172 @(399,21);
          logo Ticto na tela posicionado em % do box */}
      <div className="absolute right-[28px] top-[17px] h-[100px] w-[83px] lg:left-[399px] lg:right-auto lg:top-[21px] lg:h-[172px] lg:w-[158px]">
        <Image
          src="/images/lp2/testimonial-3a8ae1.png"
          alt="iPhone 16 Pro"
          fill
          sizes="158px"
          className="object-cover"
        />
        <img
          src="/images/lp2/logo-ticto.svg"
          alt="Ticto"
          className="absolute left-[51.7%] top-[61.6%] w-[28%] lg:top-[68.4%]"
        />
      </div>
    </div>
  );
}
