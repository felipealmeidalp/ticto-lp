/**
 * Dados da seção Contatos Oficiais: os dois cards de atendimento (WhatsApp)
 * e os links de redes/comunidade. Números e URLs transcritos do original.
 */
export interface ContactCard {
  title: string;
  description: string;
  phone: string;
  whatsapp: string;
}

export const contactCards: ContactCard[] = [
  {
    title: "Atendimento Comercial",
    description:
      "Atendimento para novas compras e esclarecimento de dúvidas sobre o evento.",
    phone: "(19) 9 2005-0596",
    whatsapp: "https://api.whatsapp.com/send?phone=5519920050596",
  },
  {
    title: "Atendimento Ticto",
    description:
      "Atendimento exclusivo para participantes que já adquiriram o ingresso.",
    phone: "(19) 9 9919-1510",
    whatsapp: "https://api.whatsapp.com/send?phone=5519999191510",
  },
];

export interface SocialLink {
  icon: string;
  label: string;
  /** Handle (@) — presente nos Instagrams; ausente na comunidade. */
  handle?: string;
  href: string;
}

export const socialLinks: SocialLink[] = [
  {
    icon: "/images/out25-contacts-insta.svg",
    label: "Instagram Ticto",
    handle: "@tictobrasil",
    href: "https://www.instagram.com/tictobrasil/",
  },
  {
    icon: "/images/out25-contacts-insta.svg",
    label: "Instagram Outlier",
    handle: "@outlierxp",
    href: "https://www.instagram.com/outlierxp/",
  },
  {
    icon: "/images/out25-contacts-whatsapp.svg",
    label: "Comunidade Outlier XP",
    href: "https://devzapp.com.br/api-engennier/campanha/api/redirect/6750a4647f73f300016e0f6c",
  },
];
