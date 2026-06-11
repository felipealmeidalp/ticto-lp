export default function Home() {
  return (
    <main className="container-lp flex min-h-screen flex-col items-center justify-center gap-8 text-center">
      <span className="font-sans text-[13px] font-bold uppercase tracking-wide text-secondary">
        Outlier Experience 2025
      </span>

      <h1 className="font-tomato text-4xl font-bold md:text-6xl">
        Em breve, a{" "}
        <span className="text-gradient-cta">melhor experiência</span> de
        marketing digital
      </h1>

      <p className="max-w-xl font-sans text-lg text-muted">
        Fundação do design system pronta — fontes, tokens e utilitários
        configurados. As seções da landing page chegam a seguir.
      </p>

      <button className="bg-gradient-cta inline-flex items-center justify-center rounded-full px-6 py-4 font-tomato text-xl font-bold text-white">
        Garantir meu ingresso
      </button>
    </main>
  );
}
