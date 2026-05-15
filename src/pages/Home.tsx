import { Hero } from "../components/Hero";
import { ProductPanels } from "../components/ProductPanels";
import { TrustSection, FeaturesGrid, CtaSection } from "../components/Sections";
import { Testimonials } from "../components/Testimonials";

export function HomePage() {
  return (
    <>
      <Hero />
      <TrustSection />
      <ProductPanels />
      <FeaturesGrid />
      <Testimonials />
      <CtaSection />
    </>
  );
}
