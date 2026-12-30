import AboutSection from "@/components/sections/about-section";
import DueBookSection from "@/components/sections/DueBookSection";
import FAQSection from "@/components/sections/FAQSection";
import FeaturesSection from "@/components/sections/features-section";
import FinalCTASection from "@/components/sections/FinalCTASection";
import FooterSection from "@/components/sections/FooterSection";
import HeroSection from "@/components/sections/hero-section";
import RolesSection from "@/components/sections/RolesSection";


export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection/>
      <AboutSection/>
      <DueBookSection/>
      <RolesSection/>
      <FAQSection/>
      <FinalCTASection/>
      <FooterSection/>
    </>
  );
}