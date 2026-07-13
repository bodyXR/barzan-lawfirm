import type { Metadata } from "next";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ClosingCTA from "./components/ClosingCTA";
import StatsBand from "./components/StatsBand";
import HeroSection from "./components/home/HeroSection";
import AboutSnippet from "./components/home/AboutSnippet";
import ServicesSection from "./components/home/ServicesSection";
import QuoteSection from "./components/home/QuoteSection";
import VisionMission from "./components/home/VisionMission";
import ValuesSection from "./components/home/ValuesSection";
import TrustSection from "./components/home/TrustSection";
import ClientsStrip from "./components/home/ClientsStrip";

export const metadata: Metadata = {
  title: "برزان للمحاماة والاستشارات القانونية والتحكيم",
  description:
    "مكتب برزان للمحاماة والاستشارات القانونية والتحكيم — خدمات قانونية متخصصة للبنوك والمؤسسات المالية والشركات الكبرى في دولة قطر.",
};

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />
        <AboutSnippet />
        <ServicesSection />
        <QuoteSection />
        <section className="py-20 bg-background">
          <div className="container-luxe">
            <StatsBand />
          </div>
        </section>
        <VisionMission />
        <ValuesSection />
        <TrustSection />
        <ClientsStrip />
        <ClosingCTA />
      </main>
      <Footer />
    </div>
  );
}
