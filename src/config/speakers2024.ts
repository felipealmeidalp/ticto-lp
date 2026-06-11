/**
 * Palestrantes que já passaram pelo palco (edição 2024), exibidos em dois
 * carrosséis infinitos que correm em sentidos opostos. As listas são únicas;
 * a duplicação para o loop é feita no componente.
 */
export interface Speaker2024 {
  name: string;
  bio: string;
  photo: string;
}

const dir = "/images/speakers-2024";

/** Fileira de cima (corre para a esquerda). */
export const speakers2024Top: Speaker2024[] = [
  {
    name: "Thiago Finch",
    bio: "CEO da Ticto e um dos maiores nomes do marketing no Brasil.",
    photo: `${dir}/thiago-finch.webp`,
  },
  {
    name: "Renato Moreira",
    bio: "CMO da Ticto, foi o primeiro brasileiro a faturar 1 mi por mês no perpétuo.",
    photo: `${dir}/renato-moreira.webp`,
  },
  {
    name: "Alan Nicolas",
    bio: "Criador da maior comunidade de inteligência artificial da LATAM.",
    photo: `${dir}/alan-nicolas.webp`,
  },
  {
    name: "Henrique Marinho",
    bio: "Pioneiro do movimento High Ticket no Perpétuo no Brasil.",
    photo: `${dir}/henrique-marinho.webp`,
  },
  {
    name: "Rafael Marques",
    bio: "No marketing digital desde 2009 e conhecido como n°1 em funis no Brasil.",
    photo: `${dir}/rafael-marques.webp`,
  },
  {
    name: "Paulo Lacerda",
    bio: "Expert em copywriting e um dos estrategistas do Nômade Milionário.",
    photo: `${dir}/paulo-lacerda.webp`,
  },
  {
    name: "Bruno Tassitani",
    bio: "Mentor e estrategista de produtos e lançamentos perpétuos.",
    photo: `${dir}/bruno-tassitani.webp`,
  },
  {
    name: "Eduardo Heluany",
    bio: "Mente responsável por todo branding do Thiago Finch.",
    photo: `${dir}/eduardo-heluany.webp`,
  },
  {
    name: "Carolina Diniz",
    bio: "“Teacher dos Famosos” empresária e mentora de negócios.",
    photo: `${dir}/carolina-diniz.webp`,
  },
];

/** Fileira de baixo (corre para a direita). */
export const speakers2024Bottom: Speaker2024[] = [
  {
    name: "Isis Moreira",
    bio: "Mentora de negócios e uma das poucas brasileiras a faturar 8 dígitos.",
    photo: `${dir}/isis-moreira.webp`,
  },
  {
    name: "Valter Azevedo",
    bio: "Criador da Comunidade Social Media de Elite com 11 anos de experiência.",
    photo: `${dir}/valter-azevedo.webp`,
  },
  {
    name: "Julia Doorman",
    bio: "Founder da Cabelos de Rainha, soma +9 mi de seguidores nas redes sociais.",
    photo: `${dir}/julia-doorman.webp`,
  },
  {
    name: "Elainne Ourives",
    bio: "Neurocientista e pioneira em transformação quântica.",
    photo: `${dir}/elainne-ourives.webp`,
  },
  {
    name: "Will Arnhold",
    bio: "Especialista em lançamentos com +13 mi de faturamento acumulado.",
    photo: `${dir}/will-arnhold.webp`,
  },
  {
    name: "Cláudio Camozzi",
    bio: "Formado em direito entrou no digital como conselheiro estratégico.",
    photo: `${dir}/claudio-camozzi.webp`,
  },
  {
    name: "Marília Miranda",
    bio: "Influenciadora digital, é uma voz líder na indústria da maquiagem e beleza.",
    photo: `${dir}/marilia-miranda.webp`,
  },
  {
    name: "Renato Torres",
    bio: "CEO do grupo Império 55, cofundador de outras empresas.",
    photo: `${dir}/renato-torres.webp`,
  },
];
