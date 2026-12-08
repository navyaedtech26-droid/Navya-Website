import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";
import ArtworkBackdrop from "@/components/common/ArtworkBackdrop";
import { fadeUp, staggerContainer } from "@/lib/animations";

interface Crumb {
  label: string;
  href?: string;
}

interface PhotoHeroProps {
  image: string;
  imageWidth: number;
  imageHeight: number;
  /** See ArtworkBackdrop: true for generated artwork, false for real photos. */
  cropWatermark?: boolean;
  /** Extra classes for the <img>, e.g. "object-[center_35%]" for portrait photos. */
  imageClassName?: string;
  breadcrumb?: Crumb[];
  title: string;
  /** Second line of the headline, lighter. */
  subline?: string;
  intro: string;
  /** Show the "Book free consultation" / "View portfolio" pair. */
  actions?: boolean;
  /** Optional row under the actions, e.g. jump links. */
  footer?: ReactNode;
}

/** Full-bleed image hero for hub and industry pages. Text sits left on a navy scrim. */
export default function PhotoHero({
  image,
  imageWidth,
  imageHeight,
  cropWatermark = false,
  imageClassName,
  breadcrumb,
  title,
  subline,
  intro,
  actions = true,
  footer,
}: PhotoHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-bg-deep">
      <ArtworkBackdrop
        src={image}
        width={imageWidth}
        height={imageHeight}
        cropWatermark={cropWatermark}
        scrim={cropWatermark ? "left" : "photo"}
        imageClassName={imageClassName}
        priority
      />

      <Container className="flex min-h-[600px] flex-col justify-end pb-16 pt-36 lg:min-h-[680px] lg:pb-20 lg:pt-44">
        <motion.div variants={staggerContainer(0.07)} initial="hidden" animate="visible" className="max-w-3xl">
          {breadcrumb && (
            <motion.nav variants={fadeUp} aria-label="Breadcrumb" className="text-sm text-white/70">
              <ol className="flex flex-wrap items-center gap-2">
                {breadcrumb.map((crumb, index) => {
                  const last = index === breadcrumb.length - 1;
                  return (
                    <li key={crumb.label} className="flex items-center gap-2">
                      {crumb.href && !last ? (
                        <Link to={crumb.href} className="underline-offset-4 hover:text-white hover:underline">
                          {crumb.label}
                        </Link>
                      ) : (
                        <span aria-current={last ? "page" : undefined} className={last ? "text-white" : undefined}>
                          {crumb.label}
                        </span>
                      )}
                      {!last && (
                        <span aria-hidden className="text-white/40">
                          /
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </motion.nav>
          )}

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.02em] text-white [text-wrap:balance] sm:text-5xl lg:text-[3.75rem] lg:tracking-[-0.03em]"
          >
            {title}
            {subline && <span className="mt-1 block font-medium text-white/65">{subline}</span>}
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 max-w-[40rem] text-lg leading-[1.7] text-white/80 [text-wrap:pretty]">
            {intro}
          </motion.p>

          {actions && (
            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-5 text-[15px] font-medium text-heading transition-[background-color,transform] duration-fast ease-out hover:bg-neutral-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-bg-deep"
              >
                Book free consultation
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex h-12 items-center rounded-xl border border-white/25 px-5 text-[15px] font-medium text-white transition-[background-color,transform] duration-fast ease-out hover:bg-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                View portfolio
              </Link>
            </motion.div>
          )}
        </motion.div>

        {footer && (
          <motion.div variants={fadeUp} initial="hidden" animate="visible" className="mt-14">
            {footer}
          </motion.div>
        )}
      </Container>
    </section>
  );
}
