import { cn } from "@/lib/utils";

type ContainerProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Container centralizado da LP: max-width 1380px e padding lateral responsivo
 * (24px no mobile, 96px no desktop). Definido como `.container-lp` no globals.css.
 */
export function Container({ className, ...props }: ContainerProps) {
  return <div className={cn("container-lp", className)} {...props} />;
}
