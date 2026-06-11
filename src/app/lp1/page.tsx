import Image from "next/image";

import { About2024 } from "@/components/sections/About2024";
import { Brands } from "@/components/sections/Brands";
import { Contacts } from "@/components/sections/Contacts";
import { Countries } from "@/components/sections/Countries";
import { FAQ } from "@/components/sections/FAQ";
import { Features } from "@/components/sections/Features";
import { Footer } from "@/components/sections/Footer";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Location } from "@/components/sections/Location";
import { Navbar } from "@/components/sections/Navbar";
import { Pricing } from "@/components/sections/Pricing";
import { Speakers2024 } from "@/components/sections/Speakers2024";
import { Speakers2025 } from "@/components/sections/Speakers2025";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhatsappCTA } from "@/components/sections/WhatsappCTA";
import { WhatTroubleYou } from "@/components/sections/WhatTroubleYou";
import { Divider, WhatsappFloat } from "@/components/ui";

export default function Lp1Page() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhatTroubleYou />
      <Divider />
      <Speakers2025 />

      {/* Features + Depoimentos compartilham a mesma imagem de fundo (palco) */}
      <div className="relative bg-black">
        <Image
          src="/images/out25-bg-public_small.avif"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="relative z-10">
          <Features />
          <Testimonials />
        </div>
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
