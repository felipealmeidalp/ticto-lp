export type Speaker = {
  name: string;
  /** Cargo/descrição curta exibida sob o nome. */
  role: string;
  image: string;
};

/**
 * Palestrantes confirmados 2025 — ordem, nomes e descrições conforme a LP original
 * (docs/lp1-doc.md + referência visual). As fotos estão em public/images/.
 */
export const speakers2025: Speaker[] = [
  {
    name: "Renato Moreira",
    role: "Cofounder da Ticto, foi o primeiro brasileiro a faturar 1 mi por mês no perpétuo.",
    image: "/images/out25_renato_moreira.avif",
  },
  {
    name: "Thiago Finch",
    role: "Sócio da Ticto e um dos maiores nomes do marketing no Brasil.",
    image: "/images/out25_thiago_finch.avif",
  },
  {
    name: "Surpresa",
    role: "Um novo participante será anunciado em breve.",
    image: "/images/out25_surpresa.avif",
  },
  {
    name: "Lúcio Artes",
    role: "Criador do Tráfego de Escala, usa IA para escalar negócios.",
    image: "/images/out25_lucio_artes.avif",
  },
  {
    name: "Rafael Marques",
    role: "No marketing digital desde 2009, conhecido como nº1 em funis no BR.",
    image: "/images/out25_rafael_marques.avif",
  },
  {
    name: "Gregory Baler",
    role: "Diretor comercial da Ticto e bastidor de múltiplos 8D desde 2014.",
    image: "/images/out25_gregory_baler.avif",
  },
  {
    name: "Joao Adolfo",
    role: "CEO da João Financeira e especialista em YouTube.",
    image: "/images/out25_joao_adolfo.avif",
  },
  {
    name: "Rodrigo Volponi",
    role: "CMO da Ticto, Psicólogo e MSc em CyberPsychology.",
    image: "/images/out25_rodrigo_volponi.avif",
  },
];
