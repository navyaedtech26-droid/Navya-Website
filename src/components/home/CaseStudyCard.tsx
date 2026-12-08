import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/services/caseStudies";

// Homepage case study row: image on one side, the story on the other,
// alternating sides. Quiet chrome; the project image carries the color.
export default function CaseStudyCard({ study, index = 0 }: { study: CaseStudy; index?: number }) {
  const imageFirst = index % 2 === 0;
  const impact = study.content?.results?.businessImpact;

  return (
    <motion.li variants={fadeUp}>
      <Link
        to={`/portfolio/${study.slug}`}
        aria-label={`${study.client} case study`}
        className="group grid grid-cols-1 items-center gap-8 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-8 lg:grid-cols-2 lg:gap-16"
      >
        <div className={cn("overflow-hidden rounded-2xl border border-neutral-900/[0.08] bg-paper", !imageFirst && "lg:order-2")}>
          <img
            src={study.image}
            alt={`${study.client} project`}
            loading="lazy"
            decoding="async"
            className="aspect-[6/5] w-full object-cover object-top"
          />
        </div>

        <div className="flex flex-col items-start">
          {study.category && <p className="text-sm text-neutral-600">{study.category}</p>}
          <h3 className="mt-2 font-display text-2xl font-medium text-heading sm:text-[1.75rem] sm:leading-tight">
            {study.client}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-faint sm:text-lg">{study.summary}</p>

          {impact && (
            <div className="mt-6 border-l-2 border-neutral-900/10 pl-4">
              <p className="text-sm font-medium text-heading">Business impact</p>
              <p className="mt-1 text-[15px] leading-relaxed text-faint">{impact}</p>
            </div>
          )}

          {study.tags && study.tags.length > 0 && (
            <p className="mt-6 text-sm leading-relaxed text-neutral-500">{study.tags.join(" · ")}</p>
          )}

          <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-heading underline-offset-4 group-hover:underline">
            Read case study
            <ArrowRight
              size={16}
              strokeWidth={1.75}
              aria-hidden
              className="transition-transform duration-fast ease-out group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </Link>
    </motion.li>
  );
}
