import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Facebook, Link2, Linkedin, Twitter } from "lucide-react";

interface ArticleAsideProps {
  /** Absolute, canonical URL of the article (for share targets). */
  url: string;
  title: string;
  tags: string[];
}

/**
 * Sticky right-hand rail for the article view: share links, the post's topics
 * and a short contact prompt. On mobile it stacks underneath the article.
 */
export default function ArticleAside({ url, title, tags }: ArticleAsideProps) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;

  const shares = [
    { label: "Share on X", href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`, icon: Twitter },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`, icon: Linkedin },
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`, icon: Facebook },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (insecure context / permissions) — fail quietly.
    }
  };

  const iconBtn =
    "flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-900/[0.08] text-neutral-600 transition-colors duration-fast ease-out hover:bg-neutral-50 hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="space-y-8">
        <div>
          <h2 className="text-sm text-neutral-600">Share</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {shares.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className={iconBtn}>
                <s.icon size={16} strokeWidth={1.75} aria-hidden />
              </a>
            ))}
            <button type="button" onClick={copyLink} aria-label={copied ? "Link copied" : "Copy link"} className={iconBtn}>
              {copied ? <Check size={16} strokeWidth={1.75} aria-hidden /> : <Link2 size={16} strokeWidth={1.75} aria-hidden />}
            </button>
          </div>
        </div>

        {tags.length > 0 && (
          <div>
            <h2 className="text-sm text-neutral-600">Topics</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/blog?tag=${encodeURIComponent(tag)}`}
                  className="rounded-md border border-neutral-900/[0.08] px-2 py-1 text-sm text-heading transition-colors duration-fast ease-out hover:bg-neutral-50"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-neutral-900/[0.08] pt-6">
          <p className="font-display text-base font-medium text-heading">Have a project in mind?</p>
          <p className="mt-1.5 text-sm leading-relaxed text-faint">Tell us what you want to build. We reply within 24 hours</p>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium text-heading underline-offset-4 hover:underline"
          >
            Get in touch
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
          </Link>
        </div>
      </div>
    </aside>
  );
}
