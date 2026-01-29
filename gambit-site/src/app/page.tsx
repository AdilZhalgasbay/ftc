"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Team from "@/components/sections/Team";
import Roadmap from "@/components/sections/Roadmap";
import Portfolio from "@/components/sections/Portfolio";
import Resources from "@/components/sections/Resources";

export default function Home() {
  return (
    <main className="flex-1 w-full bg-black">
      <Header />
      <Hero />
      <Team />
      <Roadmap />
      <Portfolio />
      <Resources />
      <Footer />
    </main>
  );
}
