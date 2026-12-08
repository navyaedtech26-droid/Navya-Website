import { useEffect, useState } from "react";
import Container from "@/components/common/Container";
import { sectionY } from "@/components/common/SplitSection";
import CaseStudyCard from "@/components/portfolio/CaseStudyCard";
import { getRelatedCaseStudies, type CaseStudy } from "@/services/caseStudies";
import { cn } from "@/lib/utils";

export default function RelatedProjects({ currentStudy }: { currentStudy: CaseStudy }) {
  const [related, setRelated] = useState<CaseStudy[]>([]);

  useEffect(() => {
    let active = true;
    getRelatedCaseStudies(currentStudy, 2).then((data) => active && setRelated(data));
    return () => {
      active = false;
    };
  }, [currentStudy]);

  if (related.length === 0) return null;

  return (
    <section className={cn("relative border-t border-neutral-900/[0.08] bg-paper", sectionY)}>
      <Container>
        <h2 className="font-display text-2xl font-medium text-heading sm:text-[1.75rem]">More projects</h2>
        <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {related.map((study, idx) => (
            <li key={study.slug}>
              <CaseStudyCard study={study} index={idx} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
