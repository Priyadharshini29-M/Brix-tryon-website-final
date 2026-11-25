import { useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import AccessModal from "./components/layout/AccessModal";
import ExamplesPage from "./pages/ExamplesPage";
import MerchantControlsPage from "./pages/MerchantControlsPage";
import HeroSection from "./components/sections/HeroSection";
import BrandShowcase from "./components/sections/BrandShowcase";
import ProblemSection from "./components/sections/ProblemSection";
import FeaturesSection from "./components/sections/FeaturesSection";
import TryOnGallery from "./components/sections/TryOnGallery";
import ExperienceCenter from "./components/sections/ExperienceCenter";
import PrivacySection from "./components/sections/PrivacySection";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import GuidesSection from "./components/sections/GuidesSection";
import ROICalculator from "./components/sections/ROICalculator";
import PricingSection from "./components/sections/PricingSection";
import FAQSection from "./components/sections/FAQSection";
import FitSection from "./components/sections/FitSection";
import IntegrationsPage from "./pages/IntegrationsPage";
import TermsOfService from "./components/sections/TermsOfService";
import PrivacyPolicy from "./components/sections/PrivacyPolicy";
import NumbersSection from "./components/sections/NumbersSection";
import PricingPage from "./pages/PricingPage";
const routes = {
  "#/examples": ExamplesPage,
  "#/merchant-controls": MerchantControlsPage,
  "#/integrations": IntegrationsPage,
  "#/terms-of-service": TermsOfService,
  "#/privacy-policy": PrivacyPolicy,
  "#/pricing" : PricingPage
};

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const Page = routes[hash];

  useEffect(() => {
    const onHash = () => {
      const next = window.location.hash;
      setHash(next);
      if (routes[next]) {
        window.scrollTo(0, 0);
      } else {
        const id = next.slice(1);
        setTimeout(() => {
          const el = id && document.getElementById(id);
          if (el) el.scrollIntoView();
          else window.scrollTo(0, 0);
        }, 0);
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        {Page ? (
          <Page />
        ) : (
          <>
            <HeroSection />
            <BrandShowcase />
            <ProblemSection />
            <NumbersSection />
            <FeaturesSection />
            <TryOnGallery />
            <ExperienceCenter />
            <FitSection />
            <PrivacySection />
            <TestimonialsSection />
            <GuidesSection />
            <ROICalculator />
            <PricingSection />
            <FAQSection />
          </>
        )}
      </main>
      <Footer />
      <AccessModal />
    </>
  );
}
