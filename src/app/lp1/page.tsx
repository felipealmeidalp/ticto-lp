import {
  About2024,
  Brands,
  Contacts,
  Countries,
  FAQ,
  Features,
  Footer,
  Gallery,
  Hero,
  Location,
  Navbar,
  Pricing,
  Speakers2024,
  Speakers2025,
  Testimonials,
  WhatsappCTA,
  WhatsappFloat,
  WhatTroubleYou,
} from "@/components/lp1";
import { Divider } from "@/components/ui";

export default function Lp1Page() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhatTroubleYou />
      <Divider />

      {/* Palestrantes + Features + Depoimentos compartilham o mesmo fundo (palco).
          Igual ao original: background CSS de largura cheia (100% auto), ancorado
          na BASE do bloco das 3 seções e sem repetir — a imagem fica só na parte
          de baixo, o topo (Palestrantes) sobre o preto. */}
      <div className="bg-black bg-[url('/images/out25-bg-public_small.avif')] bg-auto bg-bottom bg-no-repeat md:bg-[length:100%_auto]">
        <Speakers2025 />
        <Features />
        <Testimonials />
      </div>

      <Countries />

      {/* Ingressos: fundo transparente p/ o vetor "2" da seção dos países
          transbordar por baixo; o conteúdo fica acima via z-10. */}
      <Pricing />

      <Location />

      <Brands />

      <About2024 />

      <Gallery />

      <Contacts />

      <Speakers2024 />

      <FAQ />

      <WhatsappCTA />

      <Footer />

      <WhatsappFloat />
    </>
  );
}
