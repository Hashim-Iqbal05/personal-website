import { Hero } from "@/components/home/hero";
import { TickerSection } from "@/components/home/ticker-section";
import { AboutSection } from "@/components/home/about-section";
import { VentureSection } from "@/components/home/venture-section";
import { ProductsSection } from "@/components/home/products-section";
import { WorkSection } from "@/components/home/work-section";
import { ImpactSection } from "@/components/home/impact-section";
import { SkillsSection } from "@/components/home/skills-section";
import { BeyondSection } from "@/components/home/beyond-section";
import { ContactSection } from "@/components/home/contact-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TickerSection />
      <AboutSection />
      <VentureSection />
      <ProductsSection />
      <WorkSection />
      <ImpactSection />
      <SkillsSection />
      <BeyondSection />
      <ContactSection />
    </>
  );
}
