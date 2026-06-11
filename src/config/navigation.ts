export type NavLink = {
  label: string;
  href: string;
};

/** Links da navbar (âncoras para as seções da LP). */
export const navLinks: NavLink[] = [
  { label: "Palestrantes", href: "#palestrantes" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Ingressos", href: "#ingressos" },
  { label: "Local", href: "#local" },
  { label: "FAQ", href: "#faq" },
];
