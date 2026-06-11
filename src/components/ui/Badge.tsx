import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-block text-center font-sans text-[12px] font-bold uppercase leading-[18px] tracking-wide py-1.5 px-4 rounded-[209px] border",
  {
    variants: {
      tone: {
        // Sobre fundo escuro (maioria das seções)
        dark: "bg-white/5 border-white/10 text-white",
        // Sobre fundo branco (seção FAQ)
        light: "bg-[#070707]/5 border-[#070707]/10 text-dark",
      },
    },
    defaultVariants: {
      tone: "dark",
    },
  },
);

type BadgeProps = React.ComponentPropsWithoutRef<"div"> &
  VariantProps<typeof badgeVariants>;

/**
 * Badge pill de seção (ex.: "GRUPO WHATSAPP", "FAQ", "CONTATOS OFICIAIS").
 */
export function Badge({ className, tone, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export { badgeVariants };
