import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "@/components/common/Container";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

interface CTASectionProps {
  title: string;
  subtitle: string;
  primaryButtonLabel: string;
  primaryButtonHref?: string;
  secondaryButtonLabel?: string;
  secondaryButtonHref?: string;
}

// Closing call to action, shared by every page. One solid logo-navy band:
// no grid, glow or shimmer. On dark, the primary button is off-white with
// dark text and the secondary action is a quiet text link.
export default function CTASection({
  title,
  subtitle,
  primaryButtonLabel,
  primaryButtonHref = "/contact",
  secondaryButtonLabel,
  secondaryButtonHref = "/portfolio",
}: CTASectionProps) {
  return (
    <section className="relative bg-primary py-20 lg:py-24">
      <Container>
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
        >
          <div className="max-w-2xl">
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.75rem]"
            >
              {title}
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-lg leading-relaxed text-white/70">
              {subtitle}
            </motion.p>
          </div>

          <motion.div variants={fadeUp} className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              to={primaryButtonHref}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-5 text-[15px] font-medium text-heading shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-[background-color,transform] duration-fast ease-out hover:bg-neutral-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              {primaryButtonLabel}
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>

            {secondaryButtonLabel && (
              <Link
                to={secondaryButtonHref}
                className="text-[15px] font-medium text-white/80 underline-offset-4 transition-colors duration-fast ease-out hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                {secondaryButtonLabel}
              </Link>
            )}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
