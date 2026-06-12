import { cn } from "@/lib/utils";
import { formCard, type FormField } from "@/config/lp2/content";

/**
 * Card branco de cadastro (coluna direita). Visual frame-perfect do Figma —
 * na fase de integração os campos dão lugar ao embed do YayForms.
 */
export function FormCard() {
  return (
    <div className="w-full max-w-[488px] shrink-0 rounded-[6px] bg-white px-5 py-6 lg:px-[43px] lg:py-10">
      <div className="flex flex-col gap-9">
        {/* label + heading */}
        <div className="flex flex-col gap-2">
          <span className="font-tomato text-[14px] font-bold uppercase tracking-[0.05em] text-[#5BBED9]">
            {formCard.label}
          </span>
          <h2 className="font-tomato text-[22px] font-normal leading-[1.25] text-[#0D0B1A] lg:text-[32px]">
            {formCard.heading}
          </h2>
        </div>

        {/* form */}
        <div className="flex flex-col gap-[29px]">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              {formCard.fields.map((field, i) => (
                <Field key={i} field={field} />
              ))}
            </div>
            <button
              type="button"
              className="w-full rounded-[66px] bg-[#5BBED9] px-[76px] py-4 text-center font-tomato text-[14px] font-bold leading-[1.25] tracking-[-0.01em] text-[#F6F6F6] transition-opacity hover:opacity-90"
            >
              {formCard.submit}
            </button>
          </div>
          <p className="font-tomato text-[14px] leading-[1.4] text-[#6E6E6E]">
            {formCard.terms.before}
            <span className="underline">{formCard.terms.link}</span>
            {formCard.terms.after}
          </p>
        </div>

        {/* selo de segurança */}
        <div className="flex items-center gap-3.5">
          <img
            src="/images/lp2/icon-lock.svg"
            alt=""
            aria-hidden
            className="h-6 w-auto"
          />
          <span className="font-tomato text-[14px] leading-[18px] text-[#1E1C2D]">
            {formCard.secure}
          </span>
        </div>
      </div>
    </div>
  );
}

/** Um campo (pill) do formulário, replicando os estados do mock. */
function Field({ field }: { field: FormField }) {
  const base =
    "flex items-center rounded-[66px] px-[25px] py-4 font-tomato text-[14px] leading-[1.5]";

  if (field.state === "select") {
    return (
      <div className={cn(base, "justify-between bg-[#F2F2F2] text-[#6D6D6D]")}>
        {field.textMobile ? (
          <span>
            <span className="lg:hidden">{field.textMobile}</span>
            <span className="hidden lg:inline">{field.text}</span>
          </span>
        ) : (
          <span>{field.text}</span>
        )}
        <img src="/images/lp2/select-arrow.svg" alt="" aria-hidden className="w-[10px]" />
      </div>
    );
  }

  if (field.state === "filled") {
    return (
      <div className={cn(base, "border border-[#D9D9D9] bg-white text-black")}>
        {field.text}
      </div>
    );
  }

  if (field.state === "focus") {
    return (
      <div className={cn(base, "border border-[#5BBED9] bg-white text-black")}>
        {field.text}
        <span className="ml-px inline-block h-[18px] w-px bg-[#009DFF]" aria-hidden />
      </div>
    );
  }

  // placeholder
  return <div className={cn(base, "bg-[#F2F2F2] text-[#6D6D6D]")}>{field.text}</div>;
}
