/**
 * Dados do formulário NATIVO da LP2-1 (cadastro Ticto / campanha Ebulição).
 *
 * Diferente da LP2 (que embeda o YayForms), aqui o formulário é renderizado
 * direto em React/Next — visual replicado do Figma "LPs 2025" (node 8304-77).
 * A captura/integração com o CRM entra depois; por ora só o visual.
 */

export type Lp2_1Field = {
  name: string;
  placeholder: string;
  type: "text" | "email" | "tel";
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "numeric";
};

export const lp2_1Form = {
  // bloco de cabeçalho do card
  label: "cadastro 100% gratuito",
  title: "Crie sua conta e comece a vender hoje mesmo",

  // campos de texto (ordem do Figma: nome, CPF/CNPJ, e-mail, celular)
  fields: [
    { name: "nome", placeholder: "Nome completo", type: "text", autoComplete: "name" },
    { name: "documento", placeholder: "CPF/CNPJ", type: "text", inputMode: "numeric" },
    { name: "email", placeholder: "E-mail", type: "email", autoComplete: "email" },
    { name: "celular", placeholder: "Celular", type: "tel", autoComplete: "tel", inputMode: "tel" },
  ] satisfies Lp2_1Field[],

  // select "Já vende online?" (mesmas opções da qualificação binária da LP2)
  select: {
    name: "vendeOnline",
    placeholder: "Já vende online?",
    options: ["Sim", "Ainda Não"] as const,
  },

  submitLabel: "Começar agora",

  // texto legal + selo de segurança (rodapé do card)
  disclaimer: {
    before:
      "Ao enviar seus dados, você autoriza que a Ticto entre em contato e declara estar ciente das ",
    link: "Políticas e Termos",
    after: ".",
  },
  secureLabel: "Seus dados estão seguros",
} as const;
