// UI específico da marca da LP1 (Outlier Experience). Diferente dos primitivos
// genéricos em `@/components/ui`, estes componentes carregam dados/identidade da
// LP1 (ex.: CTAButton lê `config/lp1/event`; WhatsappFloat tem o link/foto da
// Outlier). Por isso vivem dentro de `lp1/`, não no design system compartilhado.
export { CTAButton } from "./CTAButton";
export { WhatsappFloat } from "./WhatsappFloat";
