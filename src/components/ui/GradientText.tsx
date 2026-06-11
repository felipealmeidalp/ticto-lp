import { cn } from "@/lib/utils";

type GradientTextProps<T extends React.ElementType> = {
  as?: T;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/**
 * Texto com gradiente laranja→vermelho (background-clip: text).
 * Usado em trechos de destaque dos títulos (ex.: "Outlier XP 2025").
 * Renderiza um <span> por padrão; troque o elemento via prop `as`.
 */
export function GradientText<T extends React.ElementType = "span">({
  as,
  className,
  children,
  ...props
}: GradientTextProps<T>) {
  const Tag = as ?? "span";
  return (
    <Tag className={cn("text-gradient-cta", className)} {...props}>
      {children}
    </Tag>
  );
}
