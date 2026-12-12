import { Fragment, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { HOME_HERO_VIDEO, heroPoster } from "@/components/common/VideoHero";
import { useResilientAutoplay } from "@/lib/useResilientAutoplay";

// Staircase headline: the last three lines are indented (see .hero-stair in
// index.css). Each line is split into .char spans, and each span carries its
// position across the whole headline as `--i`, which the intro reveal
// ("Intro reveal" in index.css) uses to stagger the letters.
const HEADLINE_LINES: { text: string; indent?: boolean; accent?: boolean }[] = [
  { text: "Scaling" },
  { text: "the" },
  { text: "platform" },
  { text: "for", indent: true },
  { text: "your", indent: true },
  { text: "business", indent: true, accent: true },
];
const HEADLINE = HEADLINE_LINES.map((line) => line.text).join(" ");
// Index of each line's first letter within the whole headline.
const LINE_START = HEADLINE_LINES.map((_, i) =>
  HEADLINE_LINES.slice(0, i).reduce((sum, line) => sum + line.text.length, 0)
);
const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export default function HeroSection() {
  const videoRef = useResilientAutoplay();

  return (
    // The site's fixed Navbar sits above this; pt offsets its height so the
    // video and headline start below it.
    <section className="hero-stage relative overflow-hidden pt-[60px] sm:pt-[72px] md:min-h-[100svh]">
      <div className="hero-stage-inner relative">
        <div className="hero-media-wrap" aria-hidden="true">
          <video
            ref={videoRef}
            className="hero-video"
            src={HOME_HERO_VIDEO}
            poster={heroPoster(HOME_HERO_VIDEO)}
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
          {/* The per-letter spans would be read one character at a time by
              some screen readers, so the heading takes its name from the
              aria-label and the letters are hidden from the accessibility tree.
              The " " between lines is invisible (whitespace between blocks
              collapses) but keeps the words apart for crawlers that read the
              raw HTML without CSS or ARIA. */}
          <h1 className="hero-headline hero-type" aria-label={HEADLINE}>
            {HEADLINE_LINES.map((line, lineIndex) => (
              <Fragment key={line.text}>
                {lineIndex > 0 && " "}
                <span
                  aria-hidden="true"
                  className={`block overflow-hidden ${line.indent ? "hero-stair" : ""} ${
                    line.accent ? "text-[#15BCDF]" : ""
                  }`}
                >
                  {line.text.split("").map((char, i) => (
                    <span key={i} className="char inline-block" style={stagger(LINE_START[lineIndex] + i)}>
                      {char}
                    </span>
                  ))}
                </span>
              </Fragment>
            ))}
          </h1>

          {/* Plain statement of what we do and where: the headline is a
              slogan, and the "EdTech" name alone suggests an education
              product to visitors, Google and AI assistants. */}
          <p className="hero-stage-intro hero-animate-item" style={stagger(0)}>
            Websites, mobile apps, custom software and business systems for
            businesses across Nepal, built by Navya EdTech, a software team in
            Gwarko, Lalitpur.
          </p>

          <div className="hero-cta-row hero-animate-item" style={stagger(1)}>
            <Link to="/contact" className="hero-cta">
              Get started
              <span aria-hidden className="h-px w-[22px] bg-[#1a1c1e]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
