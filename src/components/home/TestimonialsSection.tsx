import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { cn } from "@/lib/utils";
import { testimonials as staticTestimonials, type Testimonial } from "@/data/testimonials";

const MAX_SHOWN = 3;

export default function TestimonialsSection({
  testimonials: providedTestimonials,
  className,
}: {
  /** Background override, e.g. "bg-paper" when it follows a mist section. */
  className?: string;
  /** Pass down already-fetched rows (e.g. from Home) to avoid a second
   *  identical Supabase round trip. Falls back to fetching its own when
   *  used standalone. */
  testimonials?: Testimonial[];
}) {
  // staticTestimonials is intentionally empty: only real, admin-published
  // reviews are ever shown (never seeded or placeholder quotes).
  const [fetchedTestimonials, setFetchedTestimonials] = useState<Testimonial[]>(staticTestimonials);

  useEffect(() => {
    if (providedTestimonials) return;
    let active = true;
    // Dynamic import keeps the @supabase/supabase-js SDK out of Home's
    // eagerly-loaded main chunk.
    import("@/services/testimonials")
      .then(({ getTestimonials }) => getTestimonials())
      .then((rows) => {
        if (active && rows && rows.length > 0) setFetchedTestimonials(rows);
      })
      .catch((err) => {
        /* eslint-disable-next-line no-console */
        console.error("Failed to load testimonials:", err);
      });
    return () => {
      active = false;
    };
  }, [providedTestimonials]);

  const testimonials = (providedTestimonials ?? fetchedTestimonials).slice(0, MAX_SHOWN);
  const hasReviews = testimonials.length > 0;

  return (
    <section className={cn("relative bg-mist section-y-sm", className)}>
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            title="What clients say"
            subtitle={
              hasReviews
                ? "Reviews from businesses we have built for, published as they are submitted"
                : "No reviews yet. We only publish reviews from clients we have worked with, so if that is you, yours could be the first"
            }
          />
          <Link
            to="/share-your-story"
            className="inline-flex shrink-0 items-center gap-2 text-[15px] font-medium text-heading underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Share your experience
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
          </Link>
        </div>

        {hasReviews && (
          <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, idx) => (
              <li key={`${t.name}-${idx}`}>
                <TestimonialCard t={t} />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}

function TestimonialCard({ t }: { t: Testimonial }) {
  // Stars only when the reviewer actually gave a rating; never default to 5.
  const rating = Math.max(0, Math.min(5, Math.round(t.rating || 0)));

  return (
    <figure className="flex h-full flex-col rounded-2xl border border-neutral-900/[0.08] bg-paper p-6">
      {rating > 0 && (
        <div className="flex gap-0.5" role="img" aria-label={`Rated ${rating} out of 5`}>
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} size={14} className="fill-accent text-accent" aria-hidden />
          ))}
        </div>
      )}

      <blockquote className={rating > 0 ? "mt-4 flex-1" : "flex-1"}>
        <p className="line-clamp-5 text-base leading-relaxed text-heading">&ldquo;{t.quote}&rdquo;</p>
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-neutral-900/[0.08] pt-5">
        {t.photoUrl ? (
          <img src={t.photoUrl} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
        ) : (
          <span
            aria-hidden
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-sm font-medium text-neutral-600"
          >
            {t.name.charAt(0)}
          </span>
        )}
        <div className="min-w-0 text-sm leading-5">
          <p className="font-medium text-heading">{t.name}</p>
          <p className="truncate text-neutral-600">
            {[t.role, t.company].filter(Boolean).join(", ")}
            {t.country ? ` · ${t.country}` : ""}
          </p>
          {(t.projectDelivered || t.hasVideoBadge) && (
            <p className="truncate text-neutral-500">
              {[t.projectDelivered, t.hasVideoBadge ? "Video review" : null].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      </figcaption>
    </figure>
  );
}
