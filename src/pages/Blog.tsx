import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import Container from "@/components/common/Container";
import PageIntro from "@/components/common/PageIntro";
import { sectionY } from "@/components/common/SplitSection";
import CTASection from "@/components/common/CTASection";
import BlogCard from "@/components/blog/BlogCard";
import BlogCardSkeleton from "@/components/blog/BlogCardSkeleton";
import { SkeletonGroup } from "@/components/common/Skeleton";
import { useAsync } from "@/hooks/useAsync";
import { getPublishedPosts, type BlogPostSummary } from "@/services/blogs";
import { breadcrumbSchema } from "@/lib/structuredData";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 9;

/** Stable empty reference so memoised filters don't re-run before posts load. */
const EMPTY_POSTS: BlogPostSummary[] = [];

export default function Blog() {
  const [searchParams] = useSearchParams();
  const { data, loading } = useAsync(() => getPublishedPosts(), []);
  const posts = data ?? EMPTY_POSTS;
  // Deep links from posts, e.g. /blog?category=Business or /blog?tag=react
  const [query, setQuery] = useState(searchParams.get("tag") ?? searchParams.get("q") ?? "");
  const [category, setCategory] = useState<string | null>(searchParams.get("category"));
  const [page, setPage] = useState(1);

  // Only categories that published posts actually use; hidden when there is just one.
  const categories = useMemo(
    () => Array.from(new Set(posts.map((p) => p.category).filter((c): c is string => Boolean(c)))).sort(),
    [posts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (category && p.category !== category) return false;
      if (!q) return true;
      return [p.title, p.excerpt, p.category, ...(p.tags ?? [])].filter(Boolean).join(" ").toLowerCase().includes(q);
    });
  }, [posts, query, category]);

  useEffect(() => {
    setPage(1);
  }, [query, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const hasPosts = posts.length > 0;

  return (
    <PageTransition>
      <Seo
        title="Blog: Websites & Business Software in Nepal | Navya EdTech"
        description="Articles on websites, business systems and the technology behind them, for growing businesses in Nepal."
        keywords={["web development blog", "business software Nepal", "website performance tips", "digital transformation articles"]}
        path="/blog"
        pageType="CollectionPage"
        jsonLd={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/blog" },
        ])}
      />

      <PageIntro
        title="Insights"
        subline="Notes from building software"
        intro="Articles on websites, business systems and the technology behind them, written for people running a business"
      />

      <section className={cn("relative bg-paper", sectionY)}>
        <Container>
          {hasPosts && (
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {categories.length > 1 ? (
                <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
                  {[null, ...categories].map((cat) => {
                    const active = category === cat;
                    return (
                      <button
                        key={cat ?? "all"}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setCategory(cat)}
                        className={cn(
                          "h-9 rounded-lg border px-3 text-sm transition-colors duration-fast ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                          active
                            ? "border-primary bg-primary text-white"
                            : "border-neutral-900/[0.08] bg-paper text-heading hover:bg-neutral-50"
                        )}
                      >
                        {cat ?? "All"}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-neutral-600">
                  {posts.length} article{posts.length === 1 ? "" : "s"}
                </p>
              )}

              <div className="relative w-full lg:max-w-xs">
                <Search size={16} strokeWidth={1.75} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search"
                  aria-label="Search articles"
                  className="h-10 w-full rounded-xl border border-neutral-900/10 bg-paper pl-10 pr-9 text-[15px] text-heading placeholder:text-neutral-500 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-neutral-500 hover:text-heading"
                  >
                    <X size={15} aria-hidden />
                  </button>
                )}
              </div>
            </div>
          )}

          {loading ? (
            <SkeletonGroup label="Loading articles" className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <BlogCardSkeleton key={i} />
              ))}
            </SkeletonGroup>
          ) : !hasPosts ? (
            <p className="max-w-xl text-lg text-faint">No articles yet. Our first posts are on the way</p>
          ) : visible.length === 0 ? (
            <div className="max-w-xl">
              <p className="text-lg text-faint">No articles match that search</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory(null);
                }}
                className="mt-4 text-[15px] font-medium text-heading underline-offset-4 hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <motion.ul
                key={`${category}-${query}-${current}`}
                variants={staggerContainer(0.04)}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
              >
                {visible.map((post) => (
                  <motion.li key={post.id} variants={fadeUp}>
                    <BlogCard post={post} />
                  </motion.li>
                ))}
              </motion.ul>
              {totalPages > 1 && <Pagination page={current} totalPages={totalPages} onChange={setPage} />}
            </>
          )}
        </Container>
      </section>

      <CTASection
        title="Have a project in mind?"
        subtitle="Tell us what you want to build. We reply within 24 hours"
        primaryButtonLabel="Book free consultation"
      />
    </PageTransition>
  );
}

function Pagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (p: number) => void }) {
  const btn =
    "flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm tabular-nums transition-colors duration-fast ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <nav aria-label="Blog pagination" className="mt-16 flex items-center justify-center gap-2 border-t border-neutral-900/[0.08] pt-8">
      <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Previous page" className={cn(btn, "border-neutral-900/[0.08] hover:bg-neutral-50")}>
        <ChevronLeft size={16} aria-hidden />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-current={n === page ? "page" : undefined}
          className={cn(btn, n === page ? "border-primary bg-primary text-white" : "border-neutral-900/[0.08] text-heading hover:bg-neutral-50")}
        >
          {n}
        </button>
      ))}
      <button type="button" disabled={page === totalPages} onClick={() => onChange(page + 1)} aria-label="Next page" className={cn(btn, "border-neutral-900/[0.08] hover:bg-neutral-50")}>
        <ChevronRight size={16} aria-hidden />
      </button>
    </nav>
  );
}
