// Conteúdo estático da LP2 (cadastro Ticto / Ebulição).
// Textos extraídos fielmente do Figma (node 8304-51 — "LPs 2025").

export const hero = {
  badge: "TRANSFORME SEU NEGÓCIO EM UMA MÁQUINA DE VENDAS",
  headline:
    "A ebulição instantânea para produtos digitais e físicos começa com a maior e mais poderosa plataforma do Brasil",
  // "como você" entra em negrito (ts4 boldWeight 700)
  socialProof: {
    before: "Milhares de empresários ",
    bold: "como você",
    after:
      " alavancaram seus negócios e alcançaram 6 e 7 dígitos no digital com as estratégias que compartilhamos.",
  },
  iphoneCard: {
    intro: "Criando sua conta na plataforma, você pode concorrer a um",
    highlight: "iPhone 16 Pro",
  },
  sponsor:
    "A Ticto tem o orgulho de ser uma das patrocinadoras do evento Ebulição por Rafa Prado e trouxe esta oportunidade especial para você.",
  rulesLabel: "Confira as regras para participar",
  steps: [
    "Crie sua conta no formulário ao lado",
    "Deposite seu nome na urna no stand da Ticto",
    "Aguarde o sorteio presencialmente no stand da Ticto",
  ],
  // No mobile o form fica abaixo (Figma mobile): passo 1 muda "ao lado" → "abaixo".
  step0Mobile: "Crie sua conta no formulário abaixo",
} as const;
