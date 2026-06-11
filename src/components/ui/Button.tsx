import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group inline-flex items-center justify-center rounded-full font-tomato font-bold transition-colors duration-200 cursor-pointer",
  {
    variants: {
      variant: {
        // CTA principal: gradiente laranja→vermelho; hover → fundo branco, texto preto
        cta: "bg-gradient-cta text-white hover:bg-none hover:bg-white hover:text-black",
        // Outline da navbar: borda laranja, fundo transparente
        outline:
          "border border-accent text-white hover:bg-white hover:text-black hover:border-white",
        // Secundário (ex.: "Fale com a gente" no FAQ): mesmo gradiente, menor
        secondary:
          "bg-gradient-cta text-white hover:bg-none hover:bg-white hover:text-black",
      },
      size: {
        sm: "px-5 py-2.5 text-base",
        md: "px-6 py-3 text-lg",
        lg: "px-6 py-4 text-2xl",
        // Botão dos cards de ingresso: full-width, fonte/padding menores
        card: "px-4 py-4 text-[15px] md:px-6 md:text-lg",
      },
    },
    defaultVariants: {
      variant: "cta",
      size: "lg",
    },
  },
);

/** Seta diagonal (↗) do CTA. */
function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type ButtonBaseProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  children: React.ReactNode;
  /**
   * Comportamento da seta ↗:
   * - `true` (padrão): espaço reservado, revela no hover (largura não muda).
   * - `"always"`: seta sempre visível ao lado do texto (CTAs dos ingressos).
   * - `false`: sem seta (botão do header).
   */
  arrow?: boolean | "always";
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
 * `href` é informado.
 *
 * Hover dos CTAs: fundo branco + texto preto. Quando `arrow` (padrão), a seta ↗
 * tem seu espaço reservado desde o início (a largura do botão não muda); no hover
 * o texto desliza para a esquerda e a seta aparece. Use `arrow={false}` no botão
 * do header (muda só as cores, sem seta).
 */
export function Button({
  className,
  variant,
  size,
  href,
  arrow = true,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  let content: React.ReactNode;
  if (arrow === "always") {
    // Seta sempre visível ao lado do texto (segue a cor do texto: branca no
    // repouso, preta no hover via `hover:text-black` do variant).
    content = (
      <>
        {children}
        <span aria-hidden className="ml-2 inline-flex shrink-0">
          <ArrowIcon />
        </span>
      </>
    );
  } else if (arrow) {
    content = (
      <>
        {/* Texto: centralizado no repouso (compensa o espaço da seta) e desliza
            14px à esquerda no hover, sem alterar a largura do botão. */}
        <span className="translate-x-[14px] transition-transform duration-300 ease-out group-hover:translate-x-0">
          {children}
        </span>
        {/* Seta: espaço sempre reservado (w-5 + ml-2); só a opacidade/slide muda. */}
        <span
          aria-hidden
          className="ml-2 inline-flex w-5 shrink-0 -translate-x-1.5 justify-center opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
        >
          <ArrowIcon />
        </span>
      </>
    );
  } else {
    content = children;
  }

  if (href !== undefined) {
    // Âncoras da própria página (#secao) usam <a> nativo para herdar o scroll
    // suave do CSS (scroll-behavior: smooth); rotas reais usam o <Link> do Next.
    if (href.startsWith("#")) {
      return (
        <a
          href={href}
          className={classes}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={classes}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}

export { buttonVariants };
