import { Layout } from "@/components/layout/layout";
import { HeroSection } from "@/components/home/hero-section";
import { ServicesPreview } from "@/components/home/services-preview";
import { ClientCarousel } from "@/components/home/client-carousel";
import { WhyChooseUsPreview } from "@/components/home/why-choose-us-preview";
import { CTASection } from "@/components/home/cta-section";
import { SEO } from "@/components/seo";

export default function Home() {
  return (
    <Layout>
      <SEO
          title="Scotlink Logistics Services LLC - Dubai | Lashing & Packing Experts"
          description="Scotlink Logistics Services LLC is your trusted partner for professional lashing and packing solutions. We specialize in securing automobiles, heavy machinery, and industrial cargo."
      />
      <HeroSection />
      <ServicesPreview />
      <ClientCarousel />
      <WhyChooseUsPreview />
      <CTASection />
    </Layout>
  );
}
