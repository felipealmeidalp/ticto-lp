import { cn } from "@/lib/utils";

type CardProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Card base reutilizado em features, depoimentos e ingressos.
 * Traz fundo translúcido e borda sutil por padrão — ajuste por seção via
 * `className` (raio, cor da borda, padding etc.).
 */
export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-white/10 bg-white/5",
        className,
      )}
      {...props}
    />
  );
}
