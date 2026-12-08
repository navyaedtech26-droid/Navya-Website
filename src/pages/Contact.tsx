import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import VideoHero from "@/components/common/VideoHero";
import Container from "@/components/common/Container";
import { sectionY } from "@/components/common/SplitSection";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import WhatHappensNext from "@/components/contact/WhatHappensNext";
import FaqSection from "@/components/common/FaqSection";
import CTASection from "@/components/common/CTASection";
import { cn } from "@/lib/utils";
import { contactFaqs } from "@/data/faqs";
import { faqPageSchema, breadcrumbSchema } from "@/lib/structuredData";

export default function Contact() {
  return (
    <PageTransition>
      <Seo
        title="Contact Navya EdTech | Software Company in Lalitpur, Nepal"
        description="Tell us about your website, app or business system. Navya EdTech replies within 24 hours, and the first call comes with no obligation."
        keywords={[
          "contact Navya EdTech",
          "software company Lalitpur contact",
          "IT services agency Nepal contact",
          "custom software consultation Nepal",
        ]}
        path="/contact"
        pageType="ContactPage"
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          faqPageSchema(contactFaqs),
        ]}
      />

      <VideoHero
        variant="stage"
        videoSrc="/videos/contact-hero.mp4"
        lines={[
          { text: "Start" },
          { text: "your" },
          { text: "next", indent: true },
          { text: "project", indent: true, accent: true },
        ]}
        intro="Tell us what you want to build, or what is slowing your business down. We reply within 24 hours, and the first call comes with no obligation."
        cta={{ label: "Send a message", href: "#contact-form" }}
      />

      <section id="contact-form" className={cn("relative scroll-mt-24 bg-paper", sectionY)}>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
            <ContactInfo />
            <ContactForm />
          </div>
        </Container>
      </section>

      <WhatHappensNext />

      <FaqSection title="Common questions" subtitle="Before you send us a message" items={contactFaqs} />

      <CTASection
        title="Want to see our work first?"
        subtitle="Browse recent client projects, then come back when you are ready"
        primaryButtonLabel="View portfolio"
        primaryButtonHref="/portfolio"
      />
    </PageTransition>
  );
}
