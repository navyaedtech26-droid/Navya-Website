import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import PageIntro from "@/components/common/PageIntro";
import Container from "@/components/common/Container";
import { sectionY } from "@/components/common/SplitSection";
import TestimonialForm from "@/components/testimonials/TestimonialForm";
import TestimonialInfo from "@/components/testimonials/TestimonialInfo";
import CTASection from "@/components/common/CTASection";
import { cn } from "@/lib/utils";

export default function ShareTestimonial() {
  return (
    <PageTransition>
      <Seo
        title="Share Your Story | Navya EdTech"
        description="Worked with Navya EdTech? Tell us how it went. Approved reviews may appear on our website."
        path="/share-your-story"
        index={false}
      />

      <PageIntro
        title="Share your experience"
        subline="For clients we have worked with"
        intro="If we have built something for you, tell us how it went. We read every review, and approved ones may appear on our website"
      />

      <section id="testimonial-form" className={cn("relative scroll-mt-24 bg-paper", sectionY)}>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
            <TestimonialInfo />
            <TestimonialForm />
          </div>
        </Container>
      </section>

      <CTASection
        title="Planning a new project?"
        subtitle="Tell us what you want to build. We reply within 24 hours"
        primaryButtonLabel="Book free consultation"
        secondaryButtonLabel="View portfolio"
        secondaryButtonHref="/portfolio"
      />
    </PageTransition>
  );
}
