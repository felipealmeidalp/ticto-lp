import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-tomato font-bold transition-[filter,background-color,opacity] duration-200 cursor-pointer",
  {
    variants: {
      variant: {
        // CTA principal: gradiente laranja→vermelho
        cta: "bg-gradient-cta text-white hover:brightness-110",
        // Outline da navbar: borda laranja, fundo transparente
        outline:
          "border border-accent text-white hover:bg-accent/10",
        // Secundário (ex.: "Fale com a gente" no FAQ): mesmo gradiente, menor
        secondary: "bg-gradient-cta text-white hover:brightness-110",
      },
      size: {
        sm: "px-5 py-2.5 text-base",
        md: "px-6 py-3 text-lg",
        lg: "px-6 py-4 text-2xl",
      },
    },
    defaultVariants: {
      variant: "cta",
      size: "lg",
    },
  },
);

type ButtonBaseProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Botão da LP. Renderiza um <button> por padrão, ou um <Link> do Next quando
 * `href` é informado (mantendo as mesmas variantes visuais).
 */
export function Button({ className, variant, size, href, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (href !== undefined) {
    return (
      <Link
        href={href}
        className={classes}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      />
    );
  }

  return (
    <button
      className={classes}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    />
  );
}

export { buttonVariants };
