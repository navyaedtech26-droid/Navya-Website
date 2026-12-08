import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import VideoHero from "@/components/common/VideoHero";
import CaseStudyGrid from "@/components/portfolio/CaseStudyGrid";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/common/CTASection";
import { breadcrumbSchema } from "@/lib/structuredData";

export default function Portfolio() {
  return (
    <PageTransition>
      <Seo
        title="Software Portfolio & Case Studies | Navya EdTech"
        description="Websites, online stores and business systems we have built for businesses in Nepal, with what each one needed and what changed."
        path="/portfolio"
        keywords={[
          "software development portfolio",
          "case studies Nepal",
          "website development examples",
          "custom software projects",
        ]}
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
          ]),
        ]}
      />

      <VideoHero
        variant="stage"
        videoSrc="/videos/portfolio-hero.mp4"
        lines={[
          { text: "Client" },
          { text: "portfolio" },
          { text: "and", indent: true },
          { text: "case", indent: true },
          { text: "studies", indent: true, accent: true },
        ]}
        intro="Websites, online stores and business systems we have built for businesses in Nepal. Each case study covers what the business needed, what we built and what changed."
        cta={{ label: "View projects", href: "#case-studies-grid" }}
        secondaryLink={{ label: "Book free consultation", href: "/contact" }}
      />

      <CaseStudyGrid />
      <TestimonialsSection />

      <CTASection
        title="Have a project like these in mind?"
        subtitle="Tell us what you want to build. We reply within 24 hours, and the first call comes with no obligation"
        primaryButtonLabel="Book free consultation"
      />
    </PageTransition>
  );
}
