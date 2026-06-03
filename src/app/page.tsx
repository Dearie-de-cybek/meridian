import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import ModulesSection from "@/components/sections/ModulesSection";
import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import SpatialSection from "@/components/sections/SpatialSection";
import ScaleSection from "@/components/sections/ScaleSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ModulesSection />
        <CapabilitiesSection />
        <SpatialSection />
        <ScaleSection />
        <TestimonialsSection />
      </main>
    </>
  );
}
