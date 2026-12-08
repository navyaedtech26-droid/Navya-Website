import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import VideoHero from "@/components/common/VideoHero";
import PhotoTile from "@/components/common/PhotoTile";
import IllustratedCard from "@/components/common/IllustratedCard";
import HowWeWorkSection from "@/components/home/HowWeWorkSection";
import { sectionY } from "@/components/common/SplitSection";
import FaqSection from "@/components/common/FaqSection";
import CTASection from "@/components/common/CTASection";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { servicePages, solutionPages } from "@/data/servicePages";
import { industryPages } from "@/data/industryPages";
import { servicesFaqs } from "@/data/faqs";
import { faqPageSchema, serviceListSchema, breadcrumbSchema } from "@/lib/structuredData";

const JUMP_LINKS = [
  { href: "#services", label: "Services", count: servicePages.length },
  { href: "#solutions", label: "Solutions", count: solutionPages.length },
  { href: "#industries", label: "Industries", count: industryPages.length },
];

export default function Services() {
  return (
    <PageTransition>
      <Seo
        title="Software Development Services in Nepal | Navya EdTech"
        description="Custom software, websites, mobile apps, AI, cloud and DevOps, plus ERP, CRM, billing and inventory systems for growing businesses in Nepal."
        path="/services"
        pageType="CollectionPage"
        keywords={[
          "custom software development Nepal",
          "enterprise solutions Nepal",
          "IT services company Nepal",
          "ERP systems",
          "AI workflows",
          "cloud infrastructure",
          "mobile app development",
          "UI UX design",
          "digital transformation",
        ]}
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          serviceListSchema([
            ...servicePages.map((p) => ({ title: p.title, description: p.seoDescription, path: `/services/${p.slug}` })),
            ...solutionPages.map((p) => ({ title: p.title, description: p.seoDescription, path: `/solutions/${p.slug}` })),
          ]),
          faqPageSchema(servicesFaqs),
        ]}
      />

      <VideoHero
        variant="split"
        videoSrc="/videos/services-hero.mp4"
        lines={[
          { text: "Services &" },
          { text: "Solutions", indent: true, accent: true },
        ]}
        intro="Custom software, websites, mobile apps, cloud and AI, plus systems for ERP, CRM, billing and inventory. Each page explains the problem it solves, how we deliver it and what it takes."
        cta={{ label: "Explore services", href: "#services" }}
        secondaryLink={{ label: "Book free consultation", href: "/contact" }}
        footer={
          <nav aria-label="On this page">
            <ul className="flex flex-wrap gap-2.5">
              {JUMP_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex h-10 items-center gap-2.5 border border-[#2b3033]/15 bg-white/75 px-3.5 font-mono text-xs uppercase tracking-[0.1em] text-[#2b3033] transition-colors duration-fast ease-out hover:border-[#0fa3c2] hover:bg-[#15bcdf]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15bcdf]"
                  >
                    {link.label}
                    <span className="tabular-nums text-[#6b6f72]">{link.count}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      {/* Services: illustrated cards */}
      <section id="services" className={cn("relative scroll-mt-24 bg-paper", sectionY)}>
        <Container>
          <SectionHeading align="left" title="Services" subtitle="What we build and run for you" />
          <motion.ul
            variants={staggerContainer(0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-10 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
          >
            {servicePages.map((page) => (
              <IllustratedCard
                key={page.slug}
                href={`/services/${page.slug}`}
                image={page.heroImage ?? "/vectors1/insights.avif"}
                title={page.title}
                description={page.seoDescription}
                icon={page.icon}
              />
            ))}
          </motion.ul>
        </Container>
      </section>

      {/* Solutions: a denser thumbnail list, so it does not read as a second identical grid */}
      <section id="solutions" className={cn("relative scroll-mt-24 bg-mist", sectionY)}>
        <Container>
          <SectionHeading
            align="left"
            title="Solutions"
            subtitle="Systems for a specific business problem, adapted to how you work"
          />
          <motion.ul
            variants={staggerContainer(0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-10 grid grid-cols-1 gap-3 sm:mt-12 lg:grid-cols-2 lg:gap-4"
          >
            {solutionPages.map((page) => (
              <motion.li key={page.slug} variants={fadeUp}>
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
              </motion.li>
            ))}
          </motion.ul>
        </Container>
      </section>

      {/* Industries: photo tiles */}
      <section id="industries" className={cn("relative scroll-mt-24 bg-paper", sectionY)}>
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading align="left" title="Industries" subtitle="How these services apply to a specific sector" />
            <Link
              to="/industries"
              className="inline-flex shrink-0 items-center gap-2 text-[15px] font-medium text-heading underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              All industries
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          </div>
          <motion.ul
            variants={staggerContainer(0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4"
          >
            {industryPages.map((industry) => (
              <motion.li key={industry.slug} variants={fadeUp}>
                <PhotoTile href={`/industries/${industry.slug}`} image={industry.heroImage} title={industry.title} />
              </motion.li>
            ))}
          </motion.ul>
        </Container>
      </section>

      {/* Process and commitments, one dark section (shared with the homepage) */}
      <HowWeWorkSection />

      <FaqSection title="Questions before you start" subtitle="How we build, launch and hand over" items={servicesFaqs} />

      <CTASection
        title="Not sure which of these you need?"
        subtitle="Tell us what is slowing your business down. We reply within 24 hours"
        primaryButtonLabel="Book free consultation"
      />
    </PageTransition>
  );
}
