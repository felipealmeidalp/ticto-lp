/**
 * 12 países representados na seção "Pessoas de mais de 12 países...".
 * Ordem exata da LP original (doc + screenshot 6): AE, US, AU, UY, PE, BR,
 * PT, PY, AR, PA, ES, CL. As flags são SVGs circulares em /images/countrys/.
 */
export interface Country {
  name: string;
  flag: string;
}

export const countries: Country[] = [
  { name: "Emirados Árabes Unidos", flag: "/images/countrys/ae.svg" },
  { name: "Estados Unidos", flag: "/images/countrys/us.svg" },
  { name: "Austrália", flag: "/images/countrys/au.svg" },
  { name: "Uruguai", flag: "/images/countrys/uy.svg" },
  { name: "Peru", flag: "/images/countrys/pe.svg" },
  { name: "Brasil", flag: "/images/countrys/br.svg" },
  { name: "Portugal", flag: "/images/countrys/pt.svg" },
  { name: "Paraguai", flag: "/images/countrys/py.svg" },
  { name: "Argentina", flag: "/images/countrys/ar.svg" },
  { name: "Panamá", flag: "/images/countrys/pa.svg" },
  { name: "Espanha", flag: "/images/countrys/es.svg" },
  { name: "Chile", flag: "/images/countrys/cl.svg" },
];
