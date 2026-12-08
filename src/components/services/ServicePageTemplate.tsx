import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import SplitSection, { dividedList as rows, sectionY } from "@/components/common/SplitSection";
import FaqSection from "@/components/common/FaqSection";
import CTASection from "@/components/common/CTASection";
import RelatedLinksSection from "@/components/common/RelatedLinksSection";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceOverview from "@/components/services/ServiceOverview";
import ProjectChecklist from "@/components/services/ProjectChecklist";
import ArtworkBackdrop from "@/components/common/ArtworkBackdrop";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { midSentence } from "@/lib/copy";
import { breadcrumbSchema, faqPageSchema, serviceSchema } from "@/lib/structuredData";
import { servicePages, solutionPages } from "@/data/servicePages";
import { industryPages } from "@/data/industryPages";
import type { ServicePage } from "@/types";

interface ServicePageTemplateProps {
  data: ServicePage;
}


export default function ServicePageTemplate({ data }: ServicePageTemplateProps) {
  const isSolution = data.category === "solution";
  const basePath = isSolution ? "/solutions" : "/services";
  const sectionLabel = isSolution ? "Solutions" : "Services";
  const path = `${basePath}/${data.slug}`;

  const relatedServices = (data.relatedServices ?? [])
    .map((slug) => servicePages.find((s) => s.slug === slug))
    .filter((s): s is ServicePage => Boolean(s));
  const relatedSolutions = (data.relatedSolutions ?? [])
    .map((slug) => solutionPages.find((s) => s.slug === slug))
    .filter((s): s is ServicePage => Boolean(s));
  const relatedIndustries = (data.relatedIndustries ?? [])
    .map((slug) => industryPages.find((p) => p.slug === slug))
    .filter((p): p is (typeof industryPages)[number] => Boolean(p));

  return (
    <PageTransition>
      <Seo
        title={data.seoTitle ?? `${data.title} in Nepal | Navya EdTech`}
        description={data.seoDescription}
        keywords={data.seoKeywords}
        path={path}
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: sectionLabel, path: basePath },
            { name: data.title, path },
          ]),
          serviceSchema({ title: data.title, description: data.seoDescription, path }),
          faqPageSchema(data.faqs),
        ]}
      />

      <ServiceHero data={data} />

      {data.overview && <ServiceOverview data={data.overview} benefitsInHero={!data.heroImage} />}

      {/* Business problem */}
      <SplitSection title={data.businessProblem.title} intro={data.businessProblem.intro}>
        <motion.ul variants={staggerContainer(0.05)} initial="hidden" whileInView="visible" viewport={viewportOnce} className={rows}>
          {data.businessProblem.painPoints.map((point) => (
            <motion.li key={point.title} variants={fadeUp} className="py-6">
              <h3 className="font-display text-lg font-medium text-heading">{point.title}</h3>
              <p className="mt-2 text-base leading-[1.75] text-faint">{point.description}</p>
            </motion.li>
          ))}
        </motion.ul>
      </SplitSection>

      {/* What you walk away with: image left, text right */}
      <section className={cn("relative overflow-hidden bg-mist", sectionY)}>
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="relative order-2 lg:order-1"
            >
              <ProjectChecklist title={data.title} items={data.implementation.deliverables} />
            </motion.div>
            <div className="order-1 lg:order-2">
              <SectionHeading align="left" title={data.implementation.title} subtitle={data.implementation.intro} />
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-[15px] font-medium text-heading underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Ask what this looks like for your business
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
                </Link>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      {/* Timeline: full-bleed image band */}
      <section className="relative isolate overflow-hidden bg-bg-deep py-20 md:py-28">
        <ArtworkBackdrop src="/home/homecta.avif" width={1536} height={1024} scrim="even" cropWatermark={false} />
        <Container>
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="max-w-2xl"
          >
            <motion.h2 variants={fadeUp} className="type-heading-l text-white [text-wrap:balance]">
              A realistic timeline
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-lg leading-[1.75] text-white/75">
              Typical ranges for each phase. The exact plan is confirmed after the discovery call
            </motion.p>
          </motion.div>
          <motion.ol
            variants={staggerContainer(0.08, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {data.timeline.map((phase) => (
              <motion.li key={phase.phase} variants={fadeUp} className="bg-[#061637]/85 p-6 lg:p-7">
                <p className="font-display text-2xl font-semibold tabular-nums text-white lg:text-3xl">{phase.duration}</p>
                <h3 className="mt-4 font-display text-base font-semibold text-white">{phase.phase}</h3>
                <p className="mt-2 text-sm leading-[1.7] text-white/70">{phase.description}</p>
              </motion.li>
            ))}
          </motion.ol>
        </Container>
      </section>

      {/* Client work: only shown when there is a real project for this service */}
      {data.caseStudy && (
        <section className={cn("relative bg-mist", sectionY)}>
          <Container>
            <SectionHeading
              align="left"
              title="Client work"
              subtitle={`A recent ${midSentence(data.title)} project`}
            />
            <motion.figure
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-12 rounded-2xl border border-neutral-900/[0.08] bg-paper p-6 sm:p-8"
            >
              <p className="text-sm text-neutral-600">{data.caseStudy.industry}</p>
              <h3 className="mt-2 font-display text-2xl font-medium text-heading">{data.caseStudy.client}</h3>
              <dl className="mt-8 grid gap-8 md:grid-cols-3">
                {(
                  [
                    ["Challenge", data.caseStudy.challenge],
                    ["Approach", data.caseStudy.approach],
                    ["Outcome", data.caseStudy.outcome],
                  ] as const
                ).map(([label, text]) => (
                  <div key={label} className="border-t border-neutral-900/[0.08] pt-4">
                    <dt className="text-sm font-medium text-heading">{label}</dt>
                    <dd className="mt-2 text-[15px] leading-relaxed text-faint">{text}</dd>
                  </div>
                ))}
              </dl>
            </motion.figure>
          </Container>
        </section>
      )}

      {/* Internal linking: sibling services/solutions + the industries this fits */}
      <RelatedLinksSection
        groups={[
          {
            title: isSolution ? "Services that pair with this" : "Related services",
            subtitle: "Capabilities that pair naturally with this one",
            items: relatedServices.map((service) => ({
              href: `/services/${service.slug}`,
              title: service.title,
              description: service.heroSubtitle,
            })),
          },
          {
            title: isSolution ? "Other solutions" : "Related solutions",
            subtitle: "Systems that solve neighbouring problems",
            items: relatedSolutions.map((solution) => ({
              href: `/solutions/${solution.slug}`,
              title: solution.title,
              description: solution.heroSubtitle,
            })),
          },
          {
            title: "Industries this fits",
            subtitle: "How this looks in practice for a specific industry",
            items: relatedIndustries.map((industry) => ({
              href: `/industries/${industry.slug}`,
              title: industry.title,
              description: industry.heroSubtitle,
            })),
          },
        ]}
      />

      <FaqSection
        title={`Questions about ${midSentence(data.title)}`}
        subtitle="The practical details of how we deliver this"
        items={data.faqs}
      />

      <CTASection title={data.cta.title} subtitle={data.cta.subtitle} primaryButtonLabel={data.cta.buttonLabel} />
    </PageTransition>
  );
}
