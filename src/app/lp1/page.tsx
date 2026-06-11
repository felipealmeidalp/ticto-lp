import Image from "next/image";

import { Countries } from "@/components/sections/Countries";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Speakers2025 } from "@/components/sections/Speakers2025";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhatTroubleYou } from "@/components/sections/WhatTroubleYou";
import { Divider } from "@/components/ui";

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

      {/* Placeholder da seção de Ingressos — fundo preto; o vetor "2" da seção
          dos países transborda por cima dela. Será construída a seguir. */}
      <section className="min-h-[640px] bg-black" />
    </>
  );
}
