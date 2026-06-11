import Image from "next/image";

import { SectionLabel } from "@/components/ui";
import { galleryPhotos } from "@/config/lp1/gallery";

/** Classes de span por foto (col/row), iguais ao arranjo bento do original. */
const SPAN = ["col-span-1 row-span-1", "col-span-2 row-span-2"] as const;

/**
 * Seção Galeria de Fotos: label + título e um grid bento de 6 imagens
 * (duas grandes 2×2 + quatro pequenas 1×1), com leve zoom no hover.
 */
export function Gallery() {
  return (
    <section id="galeria" className="bg-black py-10 md:py-[125px]">
      <div className="mx-auto flex w-full max-w-[1520px] flex-col items-center gap-16 px-6 md:px-24">
        <div className="flex flex-col items-center gap-5">
          <SectionLabel>Galeria de fotos</SectionLabel>
          <h2 className="w-full max-w-[350px] text-center font-tomato text-[24px] font-bold leading-[115%] text-[#F7F7F7] md:max-w-[622px] md:text-[36px] md:leading-[46px]">
            Confira alguns dos momentos inesquecíveis da primeira edição
          </h2>
        </div>

        <div className="grid grid-cols-2 grid-rows-6 gap-5 md:grid-cols-4 md:grid-rows-3">
          {galleryPhotos.map((photo, i) => (
            <div
              key={photo.src}
              className={`h-full w-full ${SPAN[photo.large ? 1 : 0]}`}
              style={{ order: i + 1 }}
            >
              <div className="group relative h-full cursor-pointer overflow-hidden rounded-md md:rounded-xl">
                <Image
                  src={photo.src}
                  alt="Experiências Outlier"
                  width={photo.width}
                  height={photo.height}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
