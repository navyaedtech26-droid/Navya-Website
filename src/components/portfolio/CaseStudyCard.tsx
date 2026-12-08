import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/services/caseStudies";

interface CaseStudyCardProps {
  study: CaseStudy;
  /** Kept for call-site compatibility (RelatedProjects, CaseStudyGrid). */
  index?: number;
}

// Portfolio card: project image, then the story. The image carries the colour;
// everything else stays in the neutral text roles.
export default function CaseStudyCard({ study }: CaseStudyCardProps) {
  const meta = [study.platform, study.duration].filter(Boolean).join(" · ");

  return (
    <Link
      to={`/portfolio/${study.slug}`}
      className="group flex h-full flex-col rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
    >
      <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-neutral-900/[0.08] bg-neutral-100">
        <img
          src={study.image}
          alt={`${study.client} project`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-opacity duration-fast ease-out group-hover:opacity-90"
        />
      </div>

      {study.category && <p className="mt-5 text-sm text-neutral-600">{study.category}</p>}
      <h3 className="mt-1 font-display text-xl font-medium leading-snug text-heading underline-offset-4 group-hover:underline">
        {study.client}
      </h3>
      <p className="mt-3 line-clamp-4 text-[15px] leading-relaxed text-faint">{study.summary}</p>

      {meta && <p className="mt-4 font-mono text-xs text-neutral-500">{meta}</p>}
      {study.tags && study.tags.length > 0 && (
        <p className="mt-2 text-sm leading-relaxed text-neutral-500">{study.tags.join(" · ")}</p>
      )}

      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-medium text-heading">
        Read case study
        <ArrowRight
          size={16}
          strokeWidth={1.75}
          aria-hidden
          className="transition-transform duration-fast ease-out group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
