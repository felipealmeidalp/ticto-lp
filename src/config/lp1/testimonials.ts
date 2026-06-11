export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  thumb: string;
  /** ID do vídeo no YouTube (abre em popup ao clicar no play). */
  videoId: string;
};

/**
 * Depoimentos ("Conheça algumas das histórias de Outliers...").
 * Thumbnails em public/images/ (já trazem nome + Ticto Legends embutidos).
 */
export const testimonials: Testimonial[] = [
  {
    name: "Matheus Borges",
    role: "Mentor e Infoprodutor",
    quote: "“Com a Ticto meus resultados cresceram exponencialmente”",
    thumb: "/images/out25_dep-matheus.avif",
    videoId: "TUPwL5z7Rl8",
  },
  {
    name: "Iuri Meira",
    role: "Empresário e Infoprodutor",
    quote: "“O grande diferencial da Ticto é o relacionamento com os produtores”",
    thumb: "/images/out25_dep-iuri.avif",
    videoId: "BrUyldTX5kQ",
  },
  {
    name: "Davy Barros",
    role: "Estrategista digital",
    quote: "“Dobramos a conversão de order bump sem mudar nada”",
    thumb: "/images/out25_dep-davy.avif",
    videoId: "UcYVyAOZXng",
  },
  {
    name: "Bruno Aguiar",
    role: "Investidor e Infoprodutor",
    quote: "“Com a Ticto aumentamos a nossa conversão em pelo menos 15%”",
    thumb: "/images/out25_dep-bruno.avif",
    videoId: "jWiqchicEKE",
  },
];
