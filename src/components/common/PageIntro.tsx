import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";
import { fadeUp, staggerContainer } from "@/lib/animations";

interface PageIntroProps {
  title: string;
  /** Second line of the headline, in the muted text colour. */
  subline?: string;
  intro: string;
  /** Small muted line above the headline, e.g. a "Last updated" date. */
  meta?: string;
  /** Show the "Book free consultation" / "View portfolio" pair. */
  actions?: boolean;
  /** Optional content beside the text on desktop (e.g. jump links). */
  aside?: ReactNode;
}

/** Text-only page header for the top-level overview pages (/services, /industries, /portfolio). */
export default function PageIntro({ title, subline, intro, meta, actions = false, aside }: PageIntroProps) {
  return (
    <section className="relative border-b border-neutral-900/[0.08] bg-paper pb-14 pt-28 lg:pb-20 lg:pt-36">
      <Container>
        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          animate="visible"
          className={aside ? "grid grid-cols-1 items-end gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16" : "max-w-3xl"}
        >
          <div>
            {meta && (
              <motion.p variants={fadeUp} className="mb-4 text-sm text-neutral-600">
                {meta}
              </motion.p>
            )}
            <motion.h1
              variants={fadeUp}
              className="font-display text-[2.25rem] font-medium leading-[1.08] tracking-[-0.02em] text-heading sm:text-5xl lg:text-[3.5rem] lg:tracking-[-0.03em]"
            >
              {title}
              {subline && <span className="mt-1 block text-neutral-500">{subline}</span>}
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-[38rem] text-lg leading-[1.65] text-faint">
              {intro}
            </motion.p>
            {actions && (
              <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-5 text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_1px_2px_rgba(8,30,77,0.2)] transition-[background-color,transform] duration-fast ease-out hover:bg-primary-light active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Book free consultation
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex h-12 items-center rounded-xl border border-neutral-900/10 bg-paper px-5 text-[15px] font-medium text-heading transition-[background-color,transform] duration-fast ease-out hover:bg-neutral-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  View portfolio
                </Link>
              </motion.div>
            )}
          </div>
          {aside && <motion.div variants={fadeUp}>{aside}</motion.div>}
        </motion.div>
      </Container>
    </section>
  );
}
