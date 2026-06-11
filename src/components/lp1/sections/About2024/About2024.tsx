import Image from "next/image";

import { experiencePhotos } from "@/config/lp1/experiences";

/**
 * Seção "Mais do que um evento..." (About 2024): grade de 3 fotos à esquerda
 * (uma larga no topo + duas quadradas abaixo) e o bloco de texto à direita.
 */
export function About2024() {
  return (
    <section id="experiencia" className="bg-black py-10 md:py-[125px]">
      <div className="mx-auto flex w-full max-w-[1520px] flex-col items-center justify-between gap-16 px-6 md:flex-row md:gap-32 md:px-24">
        {/* Grade de fotos */}
        <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-3">
          {experiencePhotos.map((photo) => (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              className={`h-auto w-full ${
                photo.full ? "col-span-2" : "col-span-1"
              }`}
            />
          ))}
        </div>

        {/* Texto */}
        <div className="flex flex-1 flex-col items-center gap-5 md:items-start">
          <h2 className="w-full max-w-[25ch] text-center font-tomato text-[23px] font-bold leading-[115%] text-[#F7F7F7] md:text-left md:text-[36px] md:leading-[46px]">
            Mais do que um evento tradicional, um show cinematográfico à parte!
          </h2>
          {/* leading 150% (não 135%): no original a classe é `leading-[135%   ]`
              com espaços — valor inválido que o Tailwind descarta, caindo no
              line-height 1.5 padrão (27px). Replicamos o render real (27px). */}
          <p className="text-center font-sans text-[15px] font-normal leading-[150%] text-muted md:text-left md:text-[18px]">
            Subimos a régua do mercado digital de novo e superamos as
            expectativas! Com uma trilha de conhecimento completa e conteúdos
            aplicáveis, incluindo um workbook para acompanhamento, o Outlier
            Experience 2024 ofereceu muito mais do que palestras.
            <br />
            <br />
            Tudo isso em uma temática de cinema, com um cenário de tirar o
            fôlego e detalhes pensados para o conforto dos participantes.
            Realizado no recém-reformado Teatro Anhembi, o evento contou com
            excelente acústica, cadeiras confortáveis e pipoca, energético e café
            à vontade.
            <br />
            <br />
            Combinamos aprendizado de alto nível, entretenimento e conforto para
            oferecer a excelência que só a <b>Ticto</b> conseguem entregar.
          </p>
        </div>
      </div>
    </section>
  );
}
