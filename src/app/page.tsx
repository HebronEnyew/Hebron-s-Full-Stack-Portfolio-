"use client";

import dynamic from "next/dynamic";
import { Navbar } from "@/components/ui/Navbar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { HeroSection } from "@/components/sections/HeroSection";
import ProjectsSection  from "@/components/sections/ProjectsSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TechStackMarquee from "@/components/sections/TechStackMarquee";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";
import FooterSection  from "@/components/sections/FooterSection";

const MovingCellsCanvas = dynamic(
  () => import("@/components/canvas/MovingCellsCanvas").then((mod) => mod.MovingCellsCanvas),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-x-clip  text-white cursor-default md:cursor-none">
      <CustomCursor />
      <Navbar />

      <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <MovingCellsCanvas />
        <HeroSection />
      </section>

        <ProjectsSection />

        <AboutSection />  

        <ServicesSection />

        <TechStackMarquee />

        <ExperienceSection />

        <ContactSection />

        <FooterSection />
    </main>
  );
}