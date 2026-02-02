import HeroSlider from "@/components/HeroSlider";
import AboutMayeliaMobiliteSection from "@/components/AboutSictaSection";
import InnovationSection from "@/components/InnovationSection";
import ServicesSection from "@/components/ServicesSection";
import PartnersSection from "@/components/PartnersSection";
import PageTransition from "@/components/PageTransition";

const Index = () => {
  return (
    <PageTransition>
      <div className="w-full">
        <HeroSlider />
        <AboutMayeliaMobiliteSection />
        <InnovationSection />
        <ServicesSection />
        <PartnersSection />
      </div>
    </PageTransition>
  );
};

export default Index;
