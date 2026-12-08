import { Fragment, type ReactNode } from "react";
import { HeroCtaButton, SecondaryHeroLink, type HeroAction } from "@/components/common/HeroActions";
import { useResilientAutoplay } from "@/lib/useResilientAutoplay";
import { cn } from "@/lib/utils";

export const HOME_HERO_VIDEO = "/videos/home-hero.mp4";

export const ABOUT_HERO_VIDEO = "/videos/about-hero.mp4";

/**
 * Every hero video ships with a still of its first frame next to it
 * (`<name>-poster.webp`, ~10-15 KB). The poster paints straight from the
 * prerendered HTML while the MP4 is still downloading, so the hero (usually
 * the page's LCP element) doesn't stay blank on slow mobile connections.
 */
export function heroPoster(videoSrc: string): string {
  return videoSrc.replace(/\.mp4$/, "-poster.webp");
}

export interface HeroLine {
  text: string;
  indent?: boolean;
  accent?: boolean;
}

interface VideoHeroProps {
  /** "stage" matches Home's full-bleed video + scrim; "split" matches About's two-column layout with hue-blended video. */
  variant: "stage" | "split";
  videoSrc?: string;
  lines: HeroLine[];
  intro?: string;
  cta: HeroAction;
  secondaryLink?: HeroAction;
  footer?: ReactNode;
}

export default function VideoHero({
  variant,
  videoSrc,
  lines,
  intro,
  cta,
  secondaryLink,
  footer,
}: VideoHeroProps) {
  const videoRef = useResilientAutoplay();
  const resolvedVideo = videoSrc ?? (variant === "stage" ? HOME_HERO_VIDEO : ABOUT_HERO_VIDEO);

  if (variant === "stage") {
    return (
      <section className="hero-stage relative overflow-hidden pt-[60px] sm:pt-[72px] md:min-h-[100svh]">
        <div className="hero-stage-inner relative">
          <div className="hero-media-wrap" aria-hidden="true">
            <video
              ref={videoRef}
              className="hero-video"
              src={resolvedVideo}
              poster={heroPoster(resolvedVideo)}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden
              tabIndex={-1}
            />
            <div className="hero-scrim" aria-hidden />
          </div>

          <div className="hero-copy-wrap relative">
            <h1 className="hero-type">
              {lines.map((line, i) => (
                <Fragment key={line.text}>
                  {/* Invisible between blocks; keeps words apart in raw HTML. */}
                  {i > 0 && " "}
                  <span
                    className={cn(
                      "block",
                      line.indent && "hero-stair",
                      line.accent && "text-[#15BCDF]"
                    )}
                  >
                    {line.text}
                  </span>
                </Fragment>
              ))}
            </h1>

            {intro && <p className="hero-stage-intro">{intro}</p>}

            <div className="hero-cta-row flex flex-wrap items-center gap-4 sm:gap-6">
              <HeroCtaButton action={cta} />
              {secondaryLink && <SecondaryHeroLink action={secondaryLink} />}
            </div>

            {footer && <div className="hero-cta-row pt-0">{footer}</div>}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="about-hero-stage relative overflow-hidden pt-[60px] sm:pt-[72px]">
      <div className="about-hero-inner">
        <div className="about-hero-copy">
          <h1 className="about-hero-title">
            {lines.map((line, i) => (
              <Fragment key={line.text}>
                {/* Invisible between blocks; keeps words apart in raw HTML. */}
                {i > 0 && " "}
                <span
                  className={cn(
                    "block",
                    line.indent && "about-hero-indent",
                    line.accent && "about-hero-accent-color"
                  )}
                >
                  {line.text}
                </span>
              </Fragment>
            ))}
          </h1>

          {intro && <p className="about-hero-text">{intro}</p>}

          <div className="about-hero-cta flex flex-wrap items-center gap-4 sm:gap-6">
            <HeroCtaButton action={cta} />
            {secondaryLink && <SecondaryHeroLink action={secondaryLink} />}
          </div>

          {footer && <div className="about-hero-footer">{footer}</div>}
        </div>

        <div className="about-hero-media">
          <video
            ref={videoRef}
            className="about-hero-video"
            src={resolvedVideo}
            poster={heroPoster(resolvedVideo)}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
            tabIndex={-1}
          />
          <div className="about-hero-overlay" aria-hidden />
        </div>
      </div>
    </section>
  );
}
