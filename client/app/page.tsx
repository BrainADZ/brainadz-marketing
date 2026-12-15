import type { Metadata } from "next";
import AboutSection from "@/section/about";
import BrandLogosCarousel from "@/section/brandslogoSection";
import CaseStudiesSection from "@/section/caseStudies";
import FounderDeskSameToSame from "@/section/CeoDesks";
import ContactCtaSection from "@/section/Ctas";
import FaqSection from "@/section/faqs";
import Hero from "@/section/hero";
import ImpactStartsHereSection from "@/section/ImpactStart";
import GlobalPresenceSection from "@/section/Maps";
import ServicesCardsSection from "@/section/serviceSection";
import TeamShowcaseSection from "@/section/teamShowcase";
import TestimonialSection from "@/section/Testimonials";
import { homeSchemas } from "@/lib/home-schemas";
import HomeScrollEnquiry from "@/components/HomeScrollEnquiry";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div>
      {homeSchemas.map((schema) => (
        <script
          key={schema["@id"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <main >
        <HomeScrollEnquiry />
        {/* <Hero/> */}
        <Hero/>
        <AboutSection/>
        <div id="after-studio" aria-hidden="true" />
        <FounderDeskSameToSame/>
        <ServicesCardsSection/>
        <CaseStudiesSection/>
        <div id="at-ecosystem" aria-hidden="true" />
        <ImpactStartsHereSection/>
        <BrandLogosCarousel />
        <ContactCtaSection/>
        <TeamShowcaseSection/>
        <TestimonialSection/>
        <FaqSection/>
        <GlobalPresenceSection />
      </main>
    </div>
  );
}
