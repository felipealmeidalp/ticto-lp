// Dados do footer da LP2 (extraídos do Figma node 8311:1876).

export const footer = {
  tagline:
    "A Ticto é a única plataforma focada em vendas e conversão de produtos físicos e digitais 💡",
  social: [
    { label: "Instagram", icon: "/images/lp2/social-1.svg", href: "https://www.instagram.com/tictobrasil/" },
    { label: "YouTube", icon: "/images/lp2/social-2.svg", href: "https://www.youtube.com/@tictobrasil" },
    { label: "Spotify", icon: "/images/lp2/social-3.svg", href: "https://open.spotify.com/intl-pt/artist/51xnsToHloS6iHgiCouoB1" },
    { label: "LinkedIn", icon: "/images/lp2/social-4.svg", href: "https://www.linkedin.com/company/tictobrasil" },
    { label: "Facebook", icon: "/images/lp2/social-5.svg", href: "https://www.facebook.com/tictobrasil/" },
    { label: "TikTok", icon: "/images/lp2/social-6.svg", href: "https://www.tiktok.com/@tictooficial" },
  ],
  pages: {
    title: "Páginas",
    links: [
      { label: "Entrar", href: "https://dash.ticto.com.br/signin", arrow: false },
      { label: "Suporte", href: "https://help.ticto.com.br/", arrow: true },
      { label: "Blog", href: "https://www.ticto.com.br/blog", arrow: false },
    ],
  },
  app: {
    title: "Baixe o nosso aplicativo",
    badges: [
      { label: "Disponível no Google Play", icon: "/images/lp2/badge-google.svg", href: "https://play.google.com/store/apps/details?id=com.br.ticto&hl=pt&gl=US&pli=1" },
      { label: "Baixar na App Store", icon: "/images/lp2/badge-apple.svg", href: "https://apps.apple.com/br/app/ticto/id1575379047?l=en-GB" },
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
  legalHref: "https://help.ticto.com.br/sobre-a-ticto/termos-e-politicas",
} as const;
