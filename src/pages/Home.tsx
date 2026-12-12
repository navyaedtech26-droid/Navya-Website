import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import HeroSection from "@/components/home/HeroSection";
import { HOME_HERO_VIDEO, heroPoster } from "@/components/common/VideoHero";
import TechStack from "@/components/home/TechStack";
import ServicesOverview from "@/components/home/ServicesOverview";
import EbillBanner from "@/components/home/EbillBanner";
import SolutionsSection from "@/components/home/SolutionsSection";
import IndustriesSection from "@/components/home/IndustriesSection";
import CaseStudiesSection from "@/components/home/CaseStudiesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqSection from "@/components/common/FaqSection";
import CTASection from "@/components/common/CTASection";
import { generalFaqs } from "@/data/faqs";
import { faqPageSchema } from "@/lib/structuredData";
import { testimonials as staticTestimonials, type Testimonial } from "@/data/testimonials";

export default function Home() {
  // Published testimonials for TestimonialsSection. Deliberately NOT turned
  // into Review/AggregateRating JSON-LD: reviews a business publishes about
  // itself on its own site are "self-serving" under Google's review-snippet
  // policy, so that markup is ineligible and a spam risk.
  const [testimonials, setTestimonials] = useState<Testimonial[]>(staticTestimonials);

  useEffect(() => {
    let active = true;
    // Dynamic import — see TestimonialsSection for why: it keeps the full
    // @supabase/supabase-js SDK out of Home's (eagerly-loaded) main chunk.
    import("@/services/testimonials").then(({ getTestimonials }) => {
      getTestimonials().then((rows) => {
        if (active) setTestimonials(rows);
      });
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <PageTransition>
      <Seo
        title="Navya EdTech | Software & IT Company in Lalitpur, Nepal"
        description="Navya EdTech builds websites, mobile apps, custom software and business systems for businesses in Nepal. A new software team in Gwarko, Lalitpur that replies within 24 hours."
        keywords={[
          "IT Services Nepal",
          "Software Development Company Nepal",
          "Custom Software Development Company Nepal",
          "Web Development Company Nepal",
          "Cloud Solutions Nepal",
          "Digital Transformation Nepal",
          "Custom App Development",
        ]}
        path="/"
        jsonLd={[faqPageSchema(generalFaqs)]}
      />

      {/* The hero video's poster is the homepage's LCP candidate. Preloading
          it from <head> (baked into the prerendered HTML) lets the browser
          fetch it before it parses the hero, instead of after. */}
      <Helmet>
        <link
          rel="preload"
          as="image"
          type="image/webp"
          href={heroPoster(HOME_HERO_VIDEO)}
          fetchPriority="high"
        />
      </Helmet>

      <HeroSection />
      <TechStack />
      <ServicesOverview />
      <EbillBanner />
      {/* Section treatments and surfaces alternate (paper ↔ mist): light card
          grid → image-left/text-right → photo grid. */}
      <SolutionsSection />
      <IndustriesSection />
      <CaseStudiesSection />
      <TestimonialsSection testimonials={testimonials} className="bg-paper" />
      <FaqSection
        className="bg-mist"
        title="Frequently asked questions"
        subtitle="What businesses ask before starting a project with us"
        items={generalFaqs}
      />
      <CTASection
        title="Tell us what is slowing your operations down"
        subtitle="We reply within 24 hours, and the first call comes with no obligation"
        primaryButtonLabel="Book free consultation"
      />
    </PageTransition>
  );
}
