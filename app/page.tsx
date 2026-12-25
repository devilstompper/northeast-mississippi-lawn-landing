import { About } from "@/components/about";
import { Hero } from "@/components/hero";
import { QuoteSection } from "@/components/quote-section";
import { ServiceArea } from "@/components/service-area";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhyChoose } from "@/components/why-choose";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LandscapingBusiness",
  name: site.name,
  slogan: site.slogan,
  areaServed: site.serviceArea,
  telephone: site.phoneDisplay,
  email: site.email,
  description:
    "Residential lawn maintenance, commercial lawn maintenance, and landscape design across North Mississippi and Southwest Tennessee.",
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-lime focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <WhyChoose />
        <ServiceArea />
        <QuoteSection />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
