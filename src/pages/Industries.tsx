import { motion } from "framer-motion";
import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import VideoHero from "@/components/common/VideoHero";
import PhotoTile from "@/components/common/PhotoTile";
import CTASection from "@/components/common/CTASection";
import HowWeWorkSection from "@/components/home/HowWeWorkSection";
import SolutionsSection from "@/components/home/SolutionsSection";
import { sectionY } from "@/components/common/SplitSection";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { breadcrumbSchema, serviceListSchema } from "@/lib/structuredData";
import { industryPages } from "@/data/industryPages";

/**
 * Bento spans on a 6-column grid: two wide tiles, six thirds, two wide tiles.
 * Ten industries fill it exactly; any other count falls back to thirds.
 */
function bentoSpan(index: number, count: number) {
  if (count !== 10) return "lg:col-span-2";
  return index < 2 || index >= 8 ? "lg:col-span-3" : "lg:col-span-2";
}

export default function Industries() {
  return (
    <PageTransition>
      <Seo
        title="Industries We Build Software For in Nepal | Navya EdTech"
        description="Software for schools, colleges, hospitals, hotels, restaurants, retail, NGOs, manufacturing, real estate and travel agencies in Nepal."
        path="/industries"
        pageType="CollectionPage"
        keywords={["digital transformation by industry", "industry-specific software solutions", "sector software Nepal"]}
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
          ]),
          serviceListSchema(industryPages.map((p) => ({ title: p.title, description: p.seoDescription }))),
        ]}
      />

      <VideoHero
        variant="split"
        videoSrc="/videos/industries-hero.mp4"
        lines={[
          { text: "Industries" },
          { text: "we serve", indent: true, accent: true },
        ]}
        intro="Every sector runs on different pressures: enrollment, occupancy, margin, compliance. Each page covers the specific challenges, the systems that address them and where the return comes from."
        cta={{ label: "Find your industry", href: "#all-industries" }}
        secondaryLink={{ label: "Book free consultation", href: "/contact" }}
      />

      {/* Bento grid of every industry page */}
      <section id="all-industries" className={cn("relative scroll-mt-24 bg-mist", sectionY)}>
        <Container>
          <SectionHeading
            align="left"
            title={`${industryPages.length} sectors, covered in depth`}
            subtitle="Pick yours to see the challenges we design for, the systems involved and where the return comes from"
          />
          <motion.ul
            variants={staggerContainer(0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-10 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6"
          >
            {industryPages.map((industry, index) => {
              const wide = bentoSpan(index, industryPages.length) === "lg:col-span-3";
              return (
                <motion.li key={industry.slug} variants={fadeUp} className={bentoSpan(index, industryPages.length)}>
                  <PhotoTile
                    href={`/industries/${industry.slug}`}
                    image={industry.heroImage}
                    title={industry.title}
                    subtitle={industry.highlight}
                    size="lg"
                    className={wide ? "lg:min-h-[400px]" : "lg:min-h-[320px]"}
                  />
                </motion.li>
              );
            })}
          </motion.ul>
        </Container>
      </section>

      <HowWeWorkSection />

      {/* Image left, text right: the systems that recur across sectors */}
      <SolutionsSection
        tone="paper"
        title="The systems behind every sector"
        subtitle="Different industries, the same core jobs: stock, invoices, customers, training and reporting. These are the systems we shape for each one"
      />

      <CTASection
        title="Don't see your industry?"
        subtitle="These are the sectors we cover in depth, not the only ones we work with. Tell us about your business and we will show you where the same approach applies"
        primaryButtonLabel="Book free consultation"
      />
    </PageTransition>
  );
}
