import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import CaseStudyCard from "@/components/home/CaseStudyCard";
import { Skeleton, SkeletonGroup } from "@/components/common/Skeleton";
import type { CaseStudy } from "@/services/caseStudies";
import { staggerContainer, viewportOnce } from "@/lib/animations";

export default function CaseStudiesSection() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      // Dynamic import: @/services/caseStudies pulls in the full
      // @supabase/supabase-js SDK, which is too heavy to bundle into Home's
      // eagerly-loaded main chunk just for a read-only fetch.
      const { getPublishedCaseStudies } = await import("@/services/caseStudies");
      const data = await getPublishedCaseStudies(3);
      setCaseStudies(data);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <section id="case-studies" className="relative scroll-mt-24 bg-mist section-y">
      <Container>
        <SectionHeading
          align="left"
          title="Recent work"
          subtitle="Selected projects, from what each business needed to what changed once it went live"
        />

        {loading ? (
          // Skeleton shaped like the row that lands here, so the page keeps
          // its layout instead of jumping when the fetch resolves.
          <SkeletonGroup label="Loading case studies" className="mt-12 grid grid-cols-1 items-center gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-16">
            <Skeleton className="aspect-[6/5] w-full rounded-2xl" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-8 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </SkeletonGroup>
        ) : (
          <motion.ul
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-12 flex flex-col gap-16 lg:mt-16 lg:gap-24"
          >
            {caseStudies.map((study, index) => (
              <CaseStudyCard key={study.slug} study={study} index={index} />
            ))}
          </motion.ul>
        )}
      </Container>
    </section>
  );
}
