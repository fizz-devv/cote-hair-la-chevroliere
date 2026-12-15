import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { SavoirFaireSection } from "@/components/SavoirFaireSection";
import { HoursAndAccessSection } from "@/components/HoursAndAccessSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { buildHairSalonJsonLd } from "@/lib/salon-data";

export default function HomePage() {
  const jsonLd = buildHairSalonJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="contenu-principal">
        <Hero />
        <ServicesSection />
        <SavoirFaireSection />
        <HoursAndAccessSection />
        <FaqSection />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
