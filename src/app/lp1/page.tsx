import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Speakers2025 } from "@/components/sections/Speakers2025";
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
    </>
  );
}
