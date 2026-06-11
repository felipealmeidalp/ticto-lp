/**
 * Fotos da grade da seção "Mais do que um evento..." (About 2024).
 * A primeira ocupa a linha inteira; as outras duas ficam lado a lado abaixo.
 */
export interface ExperiencePhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  full?: boolean;
}

export const experiencePhotos: ExperiencePhoto[] = [
  {
    src: "/images/experience-1.webp",
    alt: "Experiências Outlier 1",
    width: 716,
    height: 329,
    full: true,
  },
  {
    src: "/images/experience-2.webp",
    alt: "Experiências Outlier 2",
    width: 329,
    height: 329,
  },
  {
    src: "/images/experience-3.webp",
    alt: "Experiências Outlier 3",
    width: 329,
    height: 329,
  },
];
