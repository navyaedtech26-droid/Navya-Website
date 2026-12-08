import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Container from "@/components/common/Container";
import { sectionY } from "@/components/common/SplitSection";
import { Skeleton, SkeletonGroup } from "@/components/common/Skeleton";
import { cn } from "@/lib/utils";
import { fadeUp, staggerContainer } from "@/lib/animations";
import CaseStudyCard from "./CaseStudyCard";
import { getPublishedCaseStudies, type CaseStudy } from "@/services/caseStudies";

// Candidate filters. Only the ones that actually narrow the list are shown
// (see `useFilters`), so the bar grows on its own as more work is published.
const FILTERS = [
  "Web development",
  "Mobile apps",
  "AI solutions",
  "Cloud",
  "ERP",
  "CRM",
  "UI/UX",
  "Digital transformation",
  "SaaS",
  "Healthcare",
  "Education",
  "Finance",
  "Retail",
  "Manufacturing",
];

/** Free-text match, since case studies aren't tagged against this exact list. */
function matches(study: CaseStudy, filter: string) {
  const text = [study.category, study.industry, study.tags.join(" "), study.summary, study.challenge, study.solution_short]
    .join(" ")
    .toLowerCase();
  const term = filter.toLowerCase();
  if (term === "web development" && /website|react|next\.js/.test(text)) return true;
  if (term === "cloud" && /aws|azure|cloud/.test(text)) return true;
  return text.includes(term);
}

/** Filters that match some projects but not all of them; empty when fewer than two qualify. */
function useFilters(studies: CaseStudy[]) {
  return useMemo(() => {
    const useful = FILTERS.filter((f) => {
      const n = studies.filter((s) => matches(s, f)).length;
      return n > 0 && n < studies.length;
    });
    return useful.length >= 2 ? useful : [];
  }, [studies]);
}

export default function CaseStudyGrid() {
  const [active, setActive] = useState<string | null>(null);
  const [studies, setStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPublishedCaseStudies(50).then((data) => {
      setStudies(data);
      setLoading(false);
    });
  }, []);

  const filters = useFilters(studies);
  const visible = active ? studies.filter((s) => matches(s, active)) : studies;

  return (
    <section id="case-studies-grid" className={cn("relative bg-paper", sectionY)}>
      <Container>
        {filters.length > 0 && (
          <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
            {[null, ...filters].map((f) => {
              const isActive = active === f;
              return (
                <button
                  key={f ?? "all"}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(f)}
                  className={cn(
                    "h-9 rounded-lg border px-3 text-sm transition-colors duration-fast ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isActive
                      ? "border-primary bg-primary text-white"
                      : "border-neutral-900/[0.08] bg-paper text-heading hover:bg-neutral-50"
                  )}
                >
                  {f ?? "All"}
                </button>
              );
            })}
          </div>
        )}

        {loading ? (
          <SkeletonGroup label="Loading projects" className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[16/10] w-full rounded-2xl" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </SkeletonGroup>
        ) : visible.length > 0 ? (
          <motion.ul
            key={active ?? "all"}
            variants={staggerContainer(0.05)}
            initial="hidden"
            animate="visible"
            className={cn(
              "grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2",
              // Two columns until there are enough projects to fill three.
              visible.length >= 3 && "lg:grid-cols-3"
            )}
          >
            {visible.map((study, idx) => (
              <motion.li key={study.id || study.slug} variants={fadeUp}>
                <CaseStudyCard study={study} index={idx} />
              </motion.li>
            ))}
          </motion.ul>
        ) : (
          <p className="text-base text-faint">No published projects yet. Check back soon</p>
        )}
      </Container>
    </section>
  );
}
