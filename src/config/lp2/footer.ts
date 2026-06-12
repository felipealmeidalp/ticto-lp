// Dados do footer da LP2 (extraídos do Figma node 8311:1876).

export const footer = {
  tagline:
    "A Ticto é a única plataforma focada em vendas e conversão de produtos físicos e digitais 💡",
  social: [
    { label: "Instagram", icon: "/images/lp2/social-1.svg" },
    { label: "YouTube", icon: "/images/lp2/social-2.svg" },
    { label: "Spotify", icon: "/images/lp2/social-3.svg" },
    { label: "LinkedIn", icon: "/images/lp2/social-4.svg" },
    { label: "Facebook", icon: "/images/lp2/social-5.svg" },
    { label: "TikTok", icon: "/images/lp2/social-6.svg" },
  ],
  pages: {
    title: "Páginas",
    links: [
      { label: "Entrar", href: "#", arrow: false },
      { label: "Suporte", href: "#", arrow: true },
      // No mobile o 3º item é "Perguntas frequentes" (Figma mobile)
      { label: "Blog", labelMobile: "Perguntas frequentes", href: "#", arrow: false },
    ],
  },
  app: {
    title: "Baixe o nosso aplicativo",
    badges: [
      { label: "Disponível no Google Play", icon: "/images/lp2/badge-google.svg" },
      { label: "Baixar na App Store", icon: "/images/lp2/badge-apple.svg" },
    ],
    cta: "Crie sua conta",
    ctaMobile: "Crie agora sua conta",
  },
  copyright:
    "© 2025 - Ticto Tecnologia - Todos os direitos reservados. CNPJ sob nº 28.618.386/0001-19",
  seals: [
    { label: "Reclame Aqui — Empresa Indicada Prêmio 2024", src: "/images/lp2/badge-reclameaqui.png", width: 126, height: 59 },
    { label: "PCI Security Standards Council", src: "/images/lp2/badge-pci.png", width: 142, height: 43 },
  ],
  legal: "Políticas e Termos",
} as const;
