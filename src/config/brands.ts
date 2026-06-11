/**
 * Marcas exibidas na seção "Grandes marcas estarão no Outlier Experience 2025".
 * Dados/dimensões transcritos do original. `mobileClass` ajusta a largura no
 * mobile (no desktop os logos ficam no tamanho natural via `md:w-auto`).
 */
export interface Brand {
  name: string;
  logo: string;
  width: number;
  height: number;
  mobileClass?: string;
}

export const realizacao: Brand = {
  name: "Ticto",
  logo: "/images/brands/ticto.svg",
  width: 128,
  height: 37,
};

export const apoio: Brand[] = [
  {
    name: "TMB",
    logo: "/images/brands/tmb.svg",
    width: 101,
    height: 64,
    mobileClass: "w-[129px] md:w-auto",
  },
  {
    name: "Cademí",
    logo: "/images/brands/cademi.svg",
    width: 111,
    height: 30,
    mobileClass: "w-[111px] md:w-auto",
  },
  {
    name: "John Esperandino",
    logo: "/images/brands/jhon.webp",
    width: 96,
    height: 44,
    mobileClass: "w-[96px] md:w-auto",
  },
  {
    name: "1K",
    logo: "/images/brands/k.webp",
    width: 66,
    height: 66,
    mobileClass: "w-[66px] md:w-auto",
  },
  {
    name: "DLeon",
    logo: "/images/brands/dleon.webp",
    width: 54,
    height: 54,
    mobileClass: "w-[54px] md:w-auto",
  },
];

/**
 * Veículos de cobertura/imprensa. No original esta fileira fica oculta
 * (display:none) — mantida aqui para fidelidade de dados; renderizada com
 * `hidden` na seção.
 */
export const cobertura: Brand[] = [
  { name: "Rede TV", logo: "/images/brands/redetv.svg", width: 106, height: 45 },
  { name: "G1", logo: "/images/brands/g1.svg", width: 37, height: 43 },
  { name: "IG", logo: "/images/brands/ig.svg", width: 45, height: 45 },
  { name: "CBN", logo: "/images/brands/cbn.png", width: 106, height: 34 },
  { name: "SBT", logo: "/images/brands/sbt.png", width: 45, height: 45 },
];
