import { cn } from "@/lib/utils";

type SectionLabelProps = React.ComponentPropsWithoutRef<"span">;

/**
 * Label de seção (ex.: "PALESTRANTES", "INGRESSOS").
 * Space Grotesk 13px / 700, uppercase, com leve tracking.
 */
export function SectionLabel({ className, ...props }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "font-sans text-[13px] font-bold uppercase leading-[14px] tracking-[0.325px] text-secondary",
        className,
      )}
      {...props}
    />
  );
}
