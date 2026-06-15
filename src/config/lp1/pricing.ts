/**
 * Dados dos 3 ingressos do Outlier Experience 2025 (seção Ingressos).
 * Textos transcritos exatamente do original (inclusive grafias como "coffe").
 *
 * Observações de layout fiéis ao original:
 * - Apenas o BACKSTAGE exibe bloco de preço; VIP e START vão direto pro botão.
 * - Alturas diferentes saem naturais do nº de benefícios + bloco de preço:
 *   VIP (9 benefícios) > BACKSTAGE (4 + preço) > START (4).
 * - Benefícios em destaque ganham borda em gradiente: dourado (Backstage) ou
 *   laranja→vermelho (VIP).
 */
export type BenefitHighlight = "gold" | "orange";

export interface Benefit {
  text: string;
  highlight?: BenefitHighlight;
}

export interface Ticket {
  /** Identificador da categoria. */
  key: "backstage" | "vip" | "start";
  name: string;
  /** Estilo do nome no cabeçalho. */
  nameStyle: "gold" | "white";
  /** Classe utilitária do gradiente do cabeçalho. */
  headerClass: string;
  badge: string;
  image: string;
  /** Foto (full-width) ou mapa SVG (tamanho natural, centralizado). */
  imageType: "photo" | "svg";
  imageWidth: number;
  imageHeight: number;
  description: string;
  benefits: Benefit[];
  price?: {
    label: string;
    value: string;
    installments: string;
  };
  /**
   * URL do checkout deste ingresso. Após o submit do form (YayForms), a LP1
   * redireciona o usuário pra cá — ver `Pricing` → `YayFormsModal` (`onSubmit`).
   */
  checkoutUrl: string;
}

export const tickets: Ticket[] = [
  {
    key: "backstage",
    name: "Backstage",
    nameStyle: "gold",
    headerClass: "bg-gradient-backstage",
    badge: "Lote 01",
    image: "/images/img-backstage-25.webp",
    imageType: "photo",
    imageWidth: 378,
    imageHeight: 244,
    description:
      "Você terá acesso ÚNICO aos bastidores do evento onde poderá conversar com palestrantes e os diretores da Ticto nos camarins",
    benefits: [
      { text: "Tudo da categoria Start + VIP", highlight: "gold" },
      {
        text: "Acesso aos camarins do evento para interagir com palestrantes",
        highlight: "gold",
      },
      { text: "Meeting lunch com diretores da Ticto e palestrantes" },
      {
        text: "Gravação das palestras 2025 e acesso à área de membros 2024 com gravação do evento",
      },
    ],
    price: {
      label: "Ingresso Backstage",
      value: "R$ 20.000,00",
      installments: "à vista ou 12x de R$ 2.008,04",
    },
    checkoutUrl: "https://checkout.ticto.app/OFDAED9DD",
  },
  {
    key: "vip",
    name: "VIP",
    nameStyle: "white",
    headerClass: "bg-gradient-cta",
    badge: "Lote 01",
    image: "/images/out25-img-vip.svg",
    imageType: "svg",
    imageWidth: 332,
    imageHeight: 272,
    description:
      "O ingresso para quem deseja vivenciar experiência exclusiva ao lado de quem compartilha da mesma visão de crescimento.",
    benefits: [
      { text: "Tudo da categoria Start", highlight: "orange" },
      { text: "Camarote com assentos exclusivos, café e massagem" },
      { text: "Acesso ao coffe break e experiências exclusivas" },
      { text: "Coquetel VIP com palestrantes e convidados" },
      { text: "Fast Pass: credenciamento antecipado e entrada prioritária" },
      { text: "Networking qualificado com grandes nomes do mercado" },
      { text: "Acesso exclusivo ao lounge VIP do evento" },
      { text: "Credencial VIP personalizada" },
      { text: "Gravação das palestras 2025" },
    ],
    checkoutUrl: "https://checkout.ticto.app/OF505D986",
  },
  {
    key: "start",
    name: "Start",
    nameStyle: "white",
    headerClass: "bg-gradient-start",
    badge: "Lote 01",
    image: "/images/out25-img-start.svg",
    imageType: "svg",
    imageWidth: 304,
    imageHeight: 272,
    description:
      "O ingresso ideal para começar sua jornada no Outlier e sair com estratégias prontas para aplicar no seu negócio",
    benefits: [
      { text: "Acesso aos 3 dias de evento com todas as palestras" },
      { text: "Kit de boas-vindas Outlier" },
      {
        text: "Workbook oficial do evento, com organização das palestras e espaço para anotações",
      },
      { text: "Certificado de participação" },
    ],
    checkoutUrl: "https://checkout.ticto.app/O9640C91E",
  },
];
