import { cn } from "@/lib/utils";
import { Container } from "./Container";

type SectionProps = React.ComponentPropsWithoutRef<"section"> & {
  /** Quando false, não envolve o conteúdo no Container (seções full-bleed). */
  container?: boolean;
  /** Classes aplicadas ao Container interno. */
  containerClassName?: string;
};

/**
 * Wrapper de seção com espaçamento vertical padrão da LP (py-10 md:py-[92px]).
 * Sobrescreva `className` para backgrounds/paddings específicos de cada seção.
 */
export function Section({
  className,
  containerClassName,
  container = true,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn("py-10 md:py-[92px]", className)} {...props}>
      {container ? (
        <Container className={containerClassName}>{children}</Container>
      ) : (
        children
      )}
    </section>
  );
}
