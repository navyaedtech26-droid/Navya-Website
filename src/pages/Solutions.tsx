import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import VideoHero from "@/components/common/VideoHero";
import HowWeWorkSection from "@/components/home/HowWeWorkSection";
import { sectionY } from "@/components/common/SplitSection";
import CTASection from "@/components/common/CTASection";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { solutionPages } from "@/data/servicePages";
import { serviceListSchema, breadcrumbSchema } from "@/lib/structuredData";
import { SOLUTION_GROUPS as GROUPS } from "@/data/solutionGroups";
import type { ServicePage } from "@/types";

const bySlug = new Map(solutionPages.map((p) => [p.slug, p]));

function SolutionLink({ page }: { page: ServicePage }) {
  return (
    <Link
      to={`/solutions/${page.slug}`}
      className="group flex h-full items-center gap-5 rounded-2xl border border-neutral-900/[0.08] bg-paper p-3 pr-5 transition-[border-color,box-shadow] duration-300 ease-out hover:border-neutral-900/[0.14] hover:shadow-[0_14px_30px_-18px_rgba(8,30,77,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <span className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl border border-neutral-900/[0.06] bg-white sm:w-36">
        {page.heroImage && (
          <img
            src={encodeURI(page.heroImage)}
            alt=""
            width={1600}
            height={873}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-base font-semibold text-heading sm:text-lg">{page.title}</span>
        <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-faint">{page.seoDescription}</span>
      </span>
      <ArrowUpRight
        size={18}
        strokeWidth={1.5}
        aria-hidden
        className="hidden shrink-0 text-neutral-400 transition-[color,transform] duration-fast ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-heading sm:block"
      />
    </Link>
  );
}

export default function Solutions() {
  return (
    <PageTransition>
      <Seo
        title="Business Software Solutions in Nepal | Navya EdTech"
        description="ERP, CRM, billing, inventory, BI, LMS and modernization projects for businesses in Nepal, grouped by the problem each one solves."
        path="/solutions"
        pageType="CollectionPage"
        keywords={[
          "business software solutions Nepal",
          "ERP software Nepal",
          "CRM software Nepal",
          "billing software Nepal",
          "inventory management system Nepal",
          "business intelligence Nepal",
          "learning management system Nepal",
        ]}
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/solutions" },
          ]),
          serviceListSchema(
            solutionPages.map((p) => ({
              title: p.title,
              description: p.seoDescription,
              path: `/solutions/${p.slug}`,
            }))
          ),
        ]}
      />

      <VideoHero
        variant="split"
        videoSrc="/videos/services-hero.mp4"
        lines={[{ text: "Business" }, { text: "Solutions", indent: true, accent: true }]}
        intro="Systems for a specific business problem: running operations, winning customers, seeing your numbers, training staff and modernizing old software. Pick the problem, then the system."
        cta={{ label: "Find your problem", href: "#operations" }}
        secondaryLink={{ label: "Book free consultation", href: "/contact" }}
      />

      {/* How a solution differs from a service, so the two hubs don't read as duplicates */}
      <section className={cn("relative bg-paper", sectionY)}>
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <SectionHeading align="left" title="Solutions or services?" />
            <div className="space-y-4 text-base leading-relaxed text-faint sm:text-lg">
              <p>
                A <strong className="font-semibold text-heading">solution</strong> starts from a business
                problem, such as stock that never matches the books or leads that go cold, and ends with a
                working system built around how your team already operates.
              </p>
              <p>
                A{" "}
                <Link to="/services" className="font-medium text-heading underline underline-offset-4">
                  service
                </Link>{" "}
                is a capability we provide, like web development, cloud setup or UI/UX design. Most solutions
                combine several services; if you already know the capability you need, start there instead.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {GROUPS.map((group, i) => (
        <section
          key={group.id}
          id={group.id}
          className={cn("relative scroll-mt-24", i % 2 === 0 ? "bg-mist" : "bg-paper", sectionY)}
        >
          <Container>
            <SectionHeading align="left" title={group.title} subtitle={group.intro} />
            <motion.ul
              variants={staggerContainer(0.04)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-10 grid grid-cols-1 gap-3 sm:mt-12 lg:grid-cols-2 lg:gap-4"
            >
              {group.slugs.map((slug) => {
                const page = bySlug.get(slug);
                return page ? (
                  <motion.li key={slug} variants={fadeUp}>
                    <SolutionLink page={page} />
                  </motion.li>
                ) : null;
              })}
            </motion.ul>
          </Container>
        </section>
      ))}

      <section className={cn("relative bg-paper", sectionY)}>
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              align="left"
              title="See it for your sector"
              subtitle="How these systems apply to schools, hospitals, hotels, retail and more"
            />
            <Link
              to="/industries"
              className="inline-flex shrink-0 items-center gap-2 text-[15px] font-medium text-heading underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              All industries
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          </div>
        </Container>
      </section>

      <HowWeWorkSection />

      <CTASection
        title="Not sure which system you need?"
        subtitle="Describe what is slowing your business down. We reply within 24 hours"
        primaryButtonLabel="Book free consultation"
      />
    </PageTransition>
  );
}
