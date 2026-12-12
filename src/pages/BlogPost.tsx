import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import Container from "@/components/common/Container";
import CTASection from "@/components/common/CTASection";
import Reveal from "@/components/effects/Reveal";
import BlogCard from "@/components/blog/BlogCard";
import Markdown from "@/components/blog/Markdown";
import ArticleAside from "@/components/blog/ArticleAside";
import { LoadingScreen } from "@/components/common/Spinner";
import { useAsync } from "@/hooks/useAsync";
import {
  getPostBySlug,
  getRelatedPosts,
  type BlogPostSummary,
} from "@/services/blogs";
import { articleSchema, breadcrumbSchema, SITE_URL } from "@/lib/structuredData";
import { formatDate, metaDescription, pageTitle, plainTextExcerpt, sizedImage } from "@/lib/utils";

export default function BlogPostPage() {
  const { slug = "" } = useParams();
  const { data: post, loading } = useAsync(() => getPostBySlug(slug), [slug]);
  const [related, setRelated] = useState<BlogPostSummary[]>([]);

  // Pull related posts once the article resolves (and reset when it's gone).
  useEffect(() => {
    if (!post) {
      setRelated([]);
      return;
    }
    let active = true;
    getRelatedPosts(post).then((rows) => active && setRelated(rows));
    return () => {
      active = false;
    };
  }, [post]);

  if (loading) {
    return (
      <PageTransition>
        <LoadingScreen />
      </PageTransition>
    );
  }

  if (!post) {
    return (
      <PageTransition>
        <Seo
          title="Article Not Found | Navya EdTech"
          description="This article could not be found."
          path={`/blog/${slug}`}
          index={false}
        />
        <Container className="flex min-h-[60svh] flex-col items-center justify-center py-32 text-center">
          <h1 className="font-display text-3xl font-semibold text-heading">
            Article not found
          </h1>
          <p className="mt-3 text-faint">
            This post may have been moved or unpublished.
          </p>
          <Link
            to="/blog"
            className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl border border-neutral-900/10 bg-white px-5 text-[15px] font-medium text-heading transition-colors hover:bg-neutral-50"
          >
            <ArrowLeft size={16} />
            Back to blog
          </Link>
        </Container>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <Seo
        title={pageTitle(post.title)}
        description={
          metaDescription(post.excerpt) ?? plainTextExcerpt(post.content) ?? post.title
        }
        path={`/blog/${post.slug}`}
        type="article"
        image={post.cover_image ? sizedImage(post.cover_image, 1200) : undefined}
        imageAlt={post.title}
        article={{
          publishedTime: post.published_at,
          modifiedTime: post.updated_at ?? post.published_at,
          author: post.author,
          section: post.category,
          tags: post.tags,
        }}
        jsonLd={[
          articleSchema(post),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <article className="relative bg-paper pb-16 pt-28 lg:pt-36">
        <Container className="relative max-w-5xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-neutral-600 underline-offset-4 hover:text-heading hover:underline"
          >
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden />
            Insights
          </Link>

          {/* With a cover, the image itself separates header from body, so the
              rule under the header is only drawn when there is no cover. */}
          <header
            className={`mt-8 max-w-3xl ${post.cover_image ? "" : "border-b border-neutral-900/[0.08] pb-8"}`}
          >
            {post.category && (
              <Link
                to={`/blog?category=${encodeURIComponent(post.category)}`}
                className="text-sm text-neutral-600 underline-offset-4 hover:text-heading hover:underline"
              >
                {post.category}
              </Link>
            )}
            <h1 className="mt-3 font-display text-[2rem] font-medium leading-[1.12] tracking-[-0.02em] text-heading sm:text-[2.75rem]">
              {post.title}
            </h1>
            <p className="mt-5 text-sm text-neutral-600">
              {[
                post.author ? `By ${post.author}` : null,
                post.published_at ? formatDate(post.published_at) : null,
                post.read_minutes != null ? `${post.read_minutes} min read` : null,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </header>

          {/* Cover: same image as the blog card, shown wide above the body.
              It is the largest above-the-fold element (the LCP candidate), so
              it loads eagerly at high priority instead of lazily. */}
          {post.cover_image && (
            <figure className="mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-neutral-900/[0.08] bg-neutral-100">
              <img
                src={sizedImage(post.cover_image, 1600)}
                alt={post.title}
                width={1600}
                height={900}
                loading="eager"
                // Lowercase spread: React 18 warns on the camelCase prop.
                {...{ fetchpriority: "high" }}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </figure>
          )}

          {/* Editorial two-column body: readable prose on the left, a sticky
              rail (share / topics / CTA) on the right that fills the width on
              wide screens. On mobile the rail stacks below the article. */}
          <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1fr)_15rem]">
            {/* min-w-0 lets wide code blocks / tables scroll inside their own
                track instead of stretching the grid column. */}
            <div className="min-w-0">
              {post.content ? (
                <Markdown content={post.content} />
              ) : (
                <p className="text-faint">{post.excerpt}</p>
              )}
            </div>

            <ArticleAside
              url={`${SITE_URL}/blog/${post.slug}`}
              title={post.title}
              tags={post.tags}
            />
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="relative border-t border-neutral-900/[0.08] bg-paper py-16 md:py-20">
          <Container className="max-w-5xl">
            <h2 className="mb-8 font-display text-2xl font-medium text-heading">
              Related articles
            </h2>
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, i) => (
                <Reveal key={item.id} delay={i * 0.05}>
                  <BlogCard post={item} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection
        title="Have a project in mind?"
        subtitle="Tell us what you want to build. We reply within 24 hours"
        primaryButtonLabel="Book free consultation"
      />
    </PageTransition>
  );
}
