import { useEffect, useState, type ReactNode } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";
import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import Container from "@/components/common/Container";
import SplitSection, { dividedList, sectionY } from "@/components/common/SplitSection";
import CTASection from "@/components/common/CTASection";
import { Skeleton, SkeletonGroup } from "@/components/common/Skeleton";
import RelatedProjects from "@/components/case-study/RelatedProjects";
import { getCaseStudyBySlug, type CaseStudy } from "@/services/caseStudies";
import { breadcrumbSchema } from "@/lib/structuredData";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { cn, metaDescription, pageTitle } from "@/lib/utils";

// All copy on this page comes from the case study CMS (Supabase). The layout
// only adds plain section headings; a section renders only when it has content.

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <Check size={16} strokeWidth={1.75} className="mt-1 shrink-0 text-neutral-500" aria-hidden />
          <span className="text-base leading-relaxed text-heading">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Prose({ children }: { children: ReactNode }) {
  return <div className="max-w-2xl whitespace-pre-line text-lg leading-relaxed text-faint">{children}</div>;
}

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const [study, setStudy] = useState<CaseStudy | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCaseStudyBySlug(slug || "").then((data) => {
      setStudy(data);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <Container className="pb-24 pt-32 lg:pt-40">
        <SkeletonGroup label="Loading case study" className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
          <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
        </SkeletonGroup>
      </Container>
    );
  }

  if (!study) return <Navigate to="/portfolio" replace />;

  const c = study.content;
  const meta = [
    ["Industry", study.industry],
    ["Platform", study.platform],
    ["Duration", study.duration],
  ].filter(([, v]) => Boolean(v)) as [string, string][];
  const hasOverview = Boolean(c.overview.company || c.overview.background || c.overview.goals.length);
  const hasChallenges = Boolean(c.challenges.description || c.challenges.points.length);
  const hasSolution = Boolean(c.solution.approach || c.solution.features.length);
  const hasProcess = c.developmentProcess.milestones.length > 0;
  const hasResults = Boolean(c.results.businessImpact || c.results.outcomes.length || c.results.kpis.length);
  const t = c.testimonial;

  return (
    <PageTransition>
      <Seo
        title={pageTitle(`${study.client} Case Study`)}
        description={metaDescription(study.summary) ?? study.client}
        path={`/portfolio/${study.slug}`}
        keywords={[`${study.industry} software`, ...study.tags]}
        image={study.image}
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
            { name: study.client, path: `/portfolio/${study.slug}` },
          ]),
        ]}
      />

      <article>
        {/* Hero */}
        <section className="relative border-b border-neutral-900/[0.08] bg-paper pb-16 pt-28 lg:pb-20 lg:pt-36">
          <Container>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm text-neutral-600 underline-offset-4 hover:text-heading hover:underline"
            >
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden />
              Portfolio
            </Link>
            <motion.div
              variants={staggerContainer(0.06)}
              initial="hidden"
              animate="visible"
              className="mt-8 grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16"
            >
              <div>
                {study.category && (
                  <motion.p variants={fadeUp} className="text-sm text-neutral-600">
                    {study.category}
                  </motion.p>
                )}
                <motion.h1
                  variants={fadeUp}
                  className="mt-2 font-display text-[2.25rem] font-medium leading-[1.08] tracking-[-0.02em] text-heading sm:text-5xl"
                >
                  {study.client}
                </motion.h1>
                <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-faint">
                  {study.summary}
                </motion.p>
                {meta.length > 0 && (
                  <motion.dl variants={fadeUp} className="mt-8 divide-y divide-neutral-900/[0.08] border-y border-neutral-900/[0.08]">
                    {meta.map(([label, value]) => (
                      <div key={label} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 py-3">
                        <dt className="text-sm text-neutral-600">{label}</dt>
                        <dd className="text-[15px] text-heading">{value}</dd>
                      </div>
                    ))}
                  </motion.dl>
                )}
                {study.tags.length > 0 && (
                  <motion.p variants={fadeUp} className="mt-4 text-sm leading-relaxed text-neutral-500">
                    {study.tags.join(" · ")}
                  </motion.p>
                )}
              </div>
              <motion.div variants={fadeUp} className="overflow-hidden rounded-2xl border border-neutral-900/[0.08] bg-neutral-100">
                <img
                  src={study.image}
                  alt={`${study.client} project`}
                  decoding="async"
                  className="aspect-[6/5] w-full object-cover object-top"
                />
              </motion.div>
            </motion.div>
          </Container>
        </section>

        {hasOverview && (
          <SplitSection title={`About ${study.client}`} tone="mist">
            <Prose>{[c.overview.company, c.overview.background].filter(Boolean).join(" ")}</Prose>
            {c.overview.goals.length > 0 && (
              <>
                <h3 className="mt-10 font-display text-lg font-medium text-heading">Goals</h3>
                <CheckList items={c.overview.goals} />
              </>
            )}
          </SplitSection>
        )}

        {hasChallenges && (
          <SplitSection title="The challenge">
            {c.challenges.description && <Prose>{c.challenges.description}</Prose>}
            {c.challenges.points.length > 0 && (
              <ul className={cn(dividedList, c.challenges.description && "mt-8")}>
                {c.challenges.points.map((p, i) => (
                  <li key={i} className="py-4 text-base leading-relaxed text-heading">
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </SplitSection>
        )}

        {hasSolution && (
          <SplitSection title="What we built" tone="mist">
            {c.solution.approach && <Prose>{c.solution.approach}</Prose>}
            {c.solution.features.length > 0 && (
              <>
                <h3 className="mt-10 font-display text-lg font-medium text-heading">Key features</h3>
                <CheckList items={c.solution.features} />
              </>
            )}
          </SplitSection>
        )}

        {hasProcess && (
          <SplitSection
            title="How the project ran"
            intro={[c.developmentProcess.methodology, study.duration].filter(Boolean).join(" · ") || undefined}
          >
            <ol className={dividedList}>
              {c.developmentProcess.milestones.map((m, i) => (
                <li key={i} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-2 py-6">
                  <span className="pt-1 font-mono text-xs tabular-nums text-neutral-500">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-lg font-medium text-heading">{m.title}</h3>
                    {m.desc && <p className="mt-2 text-base leading-relaxed text-faint">{m.desc}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </SplitSection>
        )}

        {hasResults && (
          <SplitSection title="Results" tone="mist">
            {c.results.kpis.length > 0 && (
              <dl className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {c.results.kpis.map((k, i) => (
                  <div key={i} className="rounded-2xl border border-neutral-900/[0.08] bg-paper p-5">
                    <dd className="font-display text-3xl font-medium tabular-nums text-heading">{k.value}</dd>
                    <dt className="mt-1 text-sm text-neutral-600">{k.label}</dt>
                  </div>
                ))}
              </dl>
            )}
            {c.results.businessImpact && <Prose>{c.results.businessImpact}</Prose>}
            {c.results.outcomes.length > 0 && <CheckList items={c.results.outcomes} />}
          </SplitSection>
        )}

        {c.gallery.length > 0 && (
          <section className={cn("relative bg-paper", sectionY)}>
            <Container>
              <h2 className="font-display text-2xl font-medium text-heading sm:text-[1.75rem]">Screens</h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {c.gallery.map((src, i) => (
                  <div
                    key={src + i}
                    className={cn(
                      "overflow-hidden rounded-2xl border border-neutral-900/[0.08] bg-neutral-100",
                      i === 0 && c.gallery.length % 2 !== 0 && "md:col-span-2"
                    )}
                  >
                    <img
                      src={src}
                      alt={`${study.client} screen ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] h-full w-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>
            </Container>
          </section>
        )}

        {/* Client quote: shown only when the CMS has a real one */}
        {t.quote && (
          <section className={cn("relative bg-mist", sectionY)}>
            <Container>
              <figure className="mx-auto max-w-3xl">
                <blockquote className="font-display text-2xl font-medium leading-snug text-heading sm:text-3xl">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  {t.image && <img src={t.image} alt="" className="h-12 w-12 rounded-full object-cover" />}
                  <div className="text-sm leading-5">
                    <p className="font-medium text-heading">{t.author}</p>
                    <p className="text-neutral-600">{[t.position, t.company].filter(Boolean).join(", ")}</p>
                  </div>
                </figcaption>
              </figure>
            </Container>
          </section>
        )}
      </article>

      <RelatedProjects currentStudy={study} />

      <CTASection
        title="Have a project like this in mind?"
        subtitle="Tell us what you want to build. We reply within 24 hours, and the first call comes with no obligation"
        primaryButtonLabel="Book free consultation"
      />
    </PageTransition>
  );
}
