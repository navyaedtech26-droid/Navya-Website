import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import SplitSection, { dividedList, sectionY } from "@/components/common/SplitSection";
import FaqSection from "@/components/common/FaqSection";
import CTASection from "@/components/common/CTASection";
import RelatedLinksSection from "@/components/common/RelatedLinksSection";
import StaircaseMediaHero from "@/components/common/StaircaseMediaHero";
import DarkPointsSection from "@/components/common/DarkPointsSection";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { midSentence } from "@/lib/copy";
import { breadcrumbSchema, faqPageSchema, serviceListSchema } from "@/lib/structuredData";
import { industryPages } from "@/data/industryPages";
import { servicePages, solutionPages } from "@/data/servicePages";
import type { IndustryPage, ServicePage } from "@/types";

/** relatedServices holds serviceCategories ids (capability groupings, not
 * routes). Each maps to the one real service or solution page that best
 * represents it, and the card shows that page's own title and summary. */
const SERVICE_CATEGORY_PAGE: Record<string, { kind: "service" | "solution"; slug: string }> = {
  websites: { kind: "service", slug: "websites" },
  apps: { kind: "service", slug: "mobile-app-development" },
  systems: { kind: "service", slug: "custom-software-development" },
  "business-intelligence": { kind: "solution", slug: "business-intelligence-analytics" },
  social: { kind: "solution", slug: "social-media-growth" },
};

interface IndustryPageTemplateProps {
  data: IndustryPage;
}

export default function IndustryPageTemplate({ data }: IndustryPageTemplateProps) {
  const path = `/industries/${data.slug}`;
  const related = data.relatedIndustries
    .map((slug) => industryPages.find((p) => p.slug === slug))
    .filter((p): p is IndustryPage => Boolean(p));
  const relatedServices = data.relatedServices
    .map((id) => SERVICE_CATEGORY_PAGE[id])
    .filter(Boolean)
    .map(({ kind, slug }) => {
      const page = (kind === "service" ? servicePages : solutionPages).find((p) => p.slug === slug);
      return page ? { page, href: `/${kind === "service" ? "services" : "solutions"}/${slug}` } : null;
    })
    .filter((x): x is { page: ServicePage; href: string } => Boolean(x));
  const relatedSolutions = (data.relatedSolutions ?? [])
    .map((slug) => solutionPages.find((s) => s.slug === slug))
    .filter((s): s is ServicePage => Boolean(s));
  // The first related solution with an illustration anchors the solutions section.
  const featuredSolution = relatedSolutions.find((s) => s.heroImage);

  return (
    <PageTransition>
      <Seo
        title={data.seoTitle}
        description={data.seoDescription}
        keywords={data.seoKeywords}
        path={path}
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
            { name: data.title, path },
          ]),
          serviceListSchema([{ title: `Software for ${midSentence(data.title)}`, description: data.seoDescription }]),
          faqPageSchema(data.faqs),
        ]}
      />

      <StaircaseMediaHero
        breadcrumb={[{ label: "Industries", href: "/industries" }, { label: data.title }]}
        title={data.title}
        highlight={data.highlight}
        intro={data.heroSubtitle}
        image={data.heroImage}
        imageAlt={`${data.title} software solutions`}
        imageWidth={1600}
        imageHeight={1067}
        imageTreatment="chamfer"
        imageClassName="object-[center_40%]"
      />

      {/* Challenges */}
      <SplitSection title={data.challenges.title} intro={data.challenges.intro}>
        <motion.ul variants={staggerContainer(0.05)} initial="hidden" whileInView="visible" viewport={viewportOnce} className={dividedList}>
          {data.challenges.items.map((item) => (
            <motion.li key={item.title} variants={fadeUp} className="py-6">
              <h3 className="font-display text-lg font-medium text-heading">{item.title}</h3>
              <p className="mt-2 text-base leading-[1.75] text-faint">{item.description}</p>
            </motion.li>
          ))}
        </motion.ul>
      </SplitSection>

      {/* Solutions: the matching system's illustration left, the solutions right */}
      <section className={cn("relative bg-mist", sectionY)}>
        <Container>
          <div
            className={cn(
              "grid grid-cols-1 gap-12",
              featuredSolution?.heroImage && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16"
            )}
          >
            {featuredSolution?.heroImage && (
              <motion.figure
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="order-2 self-start lg:sticky lg:top-28 lg:order-1"
              >
                <div className="overflow-hidden rounded-3xl border border-neutral-900/[0.08] bg-white shadow-[0_30px_60px_-30px_rgba(8,30,77,0.25)]">
                  <img
                    src={encodeURI(featuredSolution.heroImage)}
                    alt=""
                    width={1600}
                    height={873}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/11] w-full object-contain p-6 sm:p-10"
                  />
                </div>
                <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-faint">
                  <span>
                    Related system: <span className="font-medium text-heading">{featuredSolution.title}</span>
                  </span>
                  <Link
                    to={`/solutions/${featuredSolution.slug}`}
                    className="inline-flex items-center gap-1.5 font-medium text-heading underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    How it works
                    <ArrowRight size={14} strokeWidth={1.75} aria-hidden />
                  </Link>
                </figcaption>
              </motion.figure>
            )}

            <div className="order-1 lg:order-2">
              <SectionHeading align="left" title={data.solutions.title} subtitle={data.solutions.intro} />
              <motion.ul
                variants={staggerContainer(0.06)}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className={cn("mt-10", dividedList)}
              >
                {data.solutions.items.map((item) => (
                  <motion.li key={item.title} variants={fadeUp} className="flex gap-5 py-6">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper text-primary shadow-[0_1px_2px_rgba(16,21,42,0.06)] ring-1 ring-neutral-900/[0.06]">
                      <item.icon size={20} strokeWidth={1.5} aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-heading">{item.title}</h3>
                      <p className="mt-2 text-[15px] leading-[1.75] text-faint">{item.description}</p>
                    </div>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Return on investment: the page's one dark section */}
      <DarkPointsSection title={data.roi.title} intro={data.roi.intro} points={data.roi.points} />

      {/* Features */}
      <section className={cn("relative bg-paper", sectionY)}>
        <Container>
          <SectionHeading align="left" title={data.features.title} subtitle={data.features.intro} />
          <motion.ul
            variants={staggerContainer(0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {data.features.items.map((item) => (
              <motion.li key={item.title} variants={fadeUp} className="border-t border-neutral-900/[0.08] pt-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/[0.06] text-primary">
                  <item.icon size={18} strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-heading">{item.title}</h3>
                <p className="mt-2 text-sm leading-[1.7] text-faint">{item.description}</p>
              </motion.li>
            ))}
          </motion.ul>
        </Container>
      </section>

      {/* Client work: only when there is a real project in this industry */}
      {data.caseStudy && (
        <section className={cn("relative bg-mist", sectionY)}>
          <Container>
            <SectionHeading align="left" title="Client work" subtitle={`A recent project for ${midSentence(data.title)}`} />
            <motion.figure
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-12 rounded-2xl border border-neutral-900/[0.08] bg-paper p-6 sm:p-8"
            >
              <h3 className="font-display text-2xl font-medium text-heading">{data.caseStudy.client}</h3>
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

      {/* Internal linking: related services, solutions and industries */}
      <RelatedLinksSection
        groups={[
          {
            title: "Services behind this",
            subtitle: "The underlying capability, in more depth",
            items: relatedServices.map(({ page, href }) => ({
              href,
              title: page.title,
              description: page.heroSubtitle,
            })),
          },
          {
            title: "Solutions for this sector",
            subtitle: "Systems we build that fit this industry",
            items: relatedSolutions.map((solution) => ({
              href: `/solutions/${solution.slug}`,
              title: solution.title,
              description: solution.heroSubtitle,
            })),
          },
          {
            title: "Related industries",
            subtitle: "How the same approach applies to neighbouring sectors",
            items: related.map((industry) => ({
              href: `/industries/${industry.slug}`,
              title: industry.title,
              description: industry.heroSubtitle,
            })),
          },
        ]}
      />

      <FaqSection
        title={`Questions about software for ${midSentence(data.title)}`}
        subtitle="The practical details of how we deliver this"
        items={data.faqs}
      />

      <CTASection title={data.cta.title} subtitle={data.cta.subtitle} primaryButtonLabel={data.cta.buttonLabel} />
    </PageTransition>
  );
}
