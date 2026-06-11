import { Button, Container, GradientText, SectionLabel } from "@/components/ui";

export default function Lp1Page() {
  return (
    <Container className="flex min-h-screen flex-col items-center justify-center gap-8 text-center">
      <SectionLabel>Outlier Experience 2025</SectionLabel>

      <h1 className="font-tomato text-4xl font-bold md:text-6xl">
        Em breve, a <GradientText>melhor experiência</GradientText> de marketing
        digital
      </h1>

      <p className="max-w-xl font-sans text-lg text-muted">
        UI primitiva e estrutura de pastas prontas. As seções da landing page
        chegam na próxima leva.
      </p>

      <Button>Garantir meu ingresso</Button>
    </Container>
  );
}
