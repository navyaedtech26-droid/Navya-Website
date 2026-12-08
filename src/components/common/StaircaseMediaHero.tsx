import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { HeroCtaButton, SecondaryHeroLink, type HeroAction } from "@/components/common/HeroActions";
import type { HeroLine } from "@/components/common/VideoHero";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface StaircaseMediaHeroProps {
  breadcrumb: BreadcrumbItem[];
  title: string;
  highlight?: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** "multiply" blends white-ground vector art onto #F2F1F0; "chamfer" frames real photos cleanly. */
  imageTreatment?: "multiply" | "chamfer";
  imageClassName?: string;
  cta?: HeroAction;
  secondaryLink?: HeroAction;
  fallbackAside?: ReactNode;
}

/**
 * Splits a page title (and highlight when title is a single word) into
 * Quantico staircase lines matching the Home hero's cadence.
 */
function buildStaircaseLines(title: string, highlight?: string): { lines: HeroLine[]; usedHighlight: boolean } {
  const words = title.trim().split(/\s+/);

  if (words.length === 1) {
    const hw = highlight ? highlight.trim().split(/\s+/) : [];
    if (hw.length >= 3) {
      const mid = Math.ceil(hw.length / 2);
      return {
        usedHighlight: true,
        lines: [
          { text: words[0] },
          { text: hw.slice(0, mid).join(" "), indent: true },
          { text: hw.slice(mid).join(" "), indent: true, accent: true },
        ],
      };
    }
    if (hw.length > 0) {
      return {
        usedHighlight: true,
        lines: [
          { text: words[0] },
          { text: highlight!.trim(), indent: true, accent: true },
        ],
      };
    }
    return { usedHighlight: false, lines: [{ text: words[0], accent: true }] };
  }

  if (words.length === 2) {
    return {
      usedHighlight: false,
      lines: [
        { text: words[0] },
        { text: words[1], indent: true, accent: true },
      ],
    };
  }

  if (words.length === 3) {
    if (words[1].toLowerCase() === "and" || words[1] === "&") {
      return {
        usedHighlight: false,
        lines: [
          { text: words[0] },
          { text: `${words[1]} ${words[2]}`, indent: true, accent: true },
        ],
      };
    }
    return {
      usedHighlight: false,
      lines: [
        { text: words[0] },
        { text: words[1] },
        { text: words[2], indent: true, accent: true },
      ],
    };
  }

  const splitAt = Math.ceil(words.length / 2);
  const lines: HeroLine[] = words.slice(0, splitAt).map((w) => ({ text: w }));
  const tail = words.slice(splitAt);
  tail.forEach((w, idx) => {
    lines.push({ text: w, indent: true, accent: idx === tail.length - 1 });
  });
  return { usedHighlight: false, lines };
}

export default function StaircaseMediaHero({
  breadcrumb,
  title,
  highlight,
  intro,
  image,
  imageAlt = "",
  imageWidth = 1600,
  imageHeight = 1000,
  imageTreatment = "multiply",
  imageClassName,
  cta = { label: "Book free consultation", href: "/contact" },
  secondaryLink = { label: "View portfolio", href: "/portfolio" },
  fallbackAside,
}: StaircaseMediaHeroProps) {
  const { lines, usedHighlight } = buildStaircaseLines(title, highlight);
  const hasAside = Boolean(image) || Boolean(fallbackAside);

  return (
    <section className="detail-hero-stage relative overflow-hidden pt-[60px] sm:pt-[72px]">
      <div className={cn("detail-hero-grid", !hasAside && "!grid-cols-1 max-w-4xl")}>
        <div>
          <nav aria-label="Breadcrumb" className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-[#6b6f72]">
            <ol className="flex flex-wrap items-center gap-2">
              {breadcrumb.map((crumb, index) => {
                const last = index === breadcrumb.length - 1;
                return (
                  <li key={crumb.label} className="flex items-center gap-2">
                    {crumb.href && !last ? (
                      <Link
                        to={crumb.href}
                        className="text-[#3a3a3a] underline-offset-4 transition-colors duration-fast hover:text-black hover:underline"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span aria-current={last ? "page" : undefined} className={last ? "text-[#2b3033]" : undefined}>
                        {crumb.label}
                      </span>
                    )}
                    {!last && (
                      <span aria-hidden="true" className="text-[#6b6f72]/60">
                        /
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* The " " between line spans is invisible (whitespace between
              blocks collapses) but keeps the words apart for crawlers and
              text extractors that read the raw HTML without CSS. */}
          <h1 className="detail-hero-title">
            {lines.map((line, i) => (
              <Fragment key={`${line.text}-${i}`}>
                {i > 0 && " "}
                <span
                  className={cn(
                    "block",
                    line.indent && "detail-hero-indent",
                    line.accent && "detail-hero-accent"
                  )}
                >
                  {line.text}
                </span>
              </Fragment>
            ))}
          </h1>

          {highlight && !usedHighlight && <p className="detail-hero-subline">{highlight}</p>}

          <p className={cn("detail-hero-text", (!highlight || usedHighlight) && "!mt-6")}>{intro}</p>

          <div className="detail-hero-actions">
            <HeroCtaButton action={cta} />
            {secondaryLink && <SecondaryHeroLink action={secondaryLink} />}
          </div>
        </div>

        {image ? (
          <div className="relative">
            {imageTreatment === "multiply" ? (
              <img
                src={encodeURI(image)}
                alt={imageAlt}
                width={imageWidth}
                height={imageHeight}
                loading="eager"
                decoding="async"
                {...{ fetchpriority: "high" }}
                className={cn("detail-hero-multiply", imageClassName)}
              />
            ) : (
              <div className="detail-hero-photo-frame">
                <img
                  src={encodeURI(image)}
                  alt={imageAlt}
                  width={imageWidth}
                  height={imageHeight}
                  loading="eager"
                  decoding="async"
                  {...{ fetchpriority: "high" }}
                  className={cn("aspect-[16/10] w-full object-cover", imageClassName)}
                />
              </div>
            )}
          </div>
        ) : (
          fallbackAside
        )}
      </div>
    </section>
  );
}
