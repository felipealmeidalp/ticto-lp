import { YayFormsInline } from "@/components/forms/YayFormsInline";
import { lp2Form } from "@/config/lp2/forms";

/**
 * Slot do formulário de cadastro (coluna direita). Ocupa o mesmo espaço do card
 * branco do Figma, mas agora com o **formulário real do YayForms** embeddado
 * inline (widget `RDNrm1B`) — a captura, o envio ao Datacrazy e o repasse de
 * UTM/SCK/SRC saem daqui. O visual mock anterior deu lugar ao embed.
 *
 * Card branco arredondado + altura fixa: o embed do YayForms tem `height:100%`,
 * então o container precisa de altura definida pra o iframe não colapsar.
 */
export function FormCard() {
  return (
    <YayFormsInline
      widgetId={lp2Form.yayFormsWidgetId}
      transitiveSearchParams={lp2Form.transitiveSearchParams}
      className="relative h-[560px] w-full max-w-[488px] shrink-0 overflow-hidden rounded-[6px] bg-white lg:h-[640px]"
    />
  );
}
