import { cn } from "@/lib/utils";

/**
 * Linha divisória sutil entre seções (fonte: `--gradient-divider` no design system).
 * Hairline de 1px que acende no centro e some nas pontas. Full-bleed por padrão.
 */
export function Divider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "h-px w-full bg-[linear-gradient(90deg,#2e2e2e_0%,#4a4a4a_50%,#2e2e2e_100%)]",
        className,
      )}
    />
  );
}
