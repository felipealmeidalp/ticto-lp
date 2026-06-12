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

export type FormFieldState = "filled" | "focus" | "placeholder" | "select";

export type FormField = {
  /** Texto exibido (valor preenchido ou placeholder) */
  text: string;
  /** Variante de texto no mobile (Figma mobile difere em alguns campos) */
  textMobile?: string;
  state: FormFieldState;
};

// Estados exatos como aparecem no mock do Figma (visual; a captura real será via
// YayForms embeddado na fase de integração).
export const formCard = {
  label: "cadastro 100% gratuito",
  heading: "Crie sua conta e comece a vender hoje mesmo",
  fields: [
    { text: "Felipe Terra", state: "filled" },
    { text: "142", state: "focus" },
    { text: "E-mail", state: "placeholder" },
    { text: "Celular", state: "placeholder" },
    { text: "Já vende online?", textMobile: "Qual seu faturamento mensal?", state: "select" },
  ] satisfies FormField[],
  submit: "Começar agora",
  // Trechos: texto base #6E6E6E, "Políticas e Termos" sublinhado.
  terms: {
    before:
      "Ao enviar seus dados, você autoriza que a Ticto entre em contato e declara estar ciente das ",
    link: "Políticas e Termos",
    after: ".",
  },
  secure: "Seus dados estão seguros",
} as const;
