import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import type { BlogPostSummary } from "@/services/blogs";
import { formatDate, sizedImage } from "@/lib/utils";

// Blog card: cover image (or a plain neutral panel when there is none), then
// meta, title and excerpt. No per-category colours; the cover carries colour.
export default function BlogCard({ post }: { post: BlogPostSummary }) {
  const meta = [
    post.category,
    post.published_at ? formatDate(post.published_at) : null,
    post.read_minutes != null ? `${post.read_minutes} min read` : null,
  ].filter(Boolean);

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex h-full flex-col rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
    >
      <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-neutral-900/[0.08] bg-neutral-100">
        {post.cover_image ? (
          <img
            src={sizedImage(post.cover_image, 800)}
            alt=""
            width={800}
            height={500}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-opacity duration-fast ease-out group-hover:opacity-90"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <BookOpen size={28} strokeWidth={1.5} className="text-neutral-400" aria-hidden />
          </div>
        )}
      </div>

      {meta.length > 0 && <p className="mt-5 text-sm text-neutral-600">{meta.join(" · ")}</p>}
      <h3 className="mt-2 font-display text-xl font-medium leading-snug text-heading underline-offset-4 group-hover:underline">
        {post.title}
      </h3>
      {post.excerpt && <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-faint">{post.excerpt}</p>}
      {post.author && <p className="mt-auto pt-5 text-sm text-neutral-500">By {post.author}</p>}
    </Link>
  );
}
