import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { navLinks } from "@/data/navigation";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";

// Illustration per solution page. Labels and one-line descriptions come from
// the navbar's Solutions group, so the two never drift apart.
const IMAGES: Record<string, string> = {
  "/solutions/erp-systems": "/vectors1/erpsolutions-clean.avif",
  "/solutions/billing-invoicing": "/vectors1/billing-clean.avif",
  "/solutions/inventory-management": "/vectors1/inventory-clean.avif",
  "/solutions/crm-systems": "/vectors1/crm-clean.avif",
  "/solutions/learning-management-systems": "/vectors1/lms-clean.avif",
  "/solutions/business-intelligence-analytics": "/vectors1/bi-clean.avif",
  "/solutions/digital-transformation": "/vectors1/digital transformation-clean.avif",
  "/solutions/cloud-devops": "/vectors1/cloudsoln-clean.avif",
};

const solutions = (navLinks.find((link) => link.label === "Solutions")?.children ?? [])
  .filter((item) => item.href in IMAGES)
  .sort((a, b) => Object.keys(IMAGES).indexOf(a.href) - Object.keys(IMAGES).indexOf(b.href))
  .map((item) => ({ ...item, image: encodeURI(IMAGES[item.href]) }));

/**
 * Image left, list right. Hovering or focusing a solution swaps the
 * illustration; every row is a real link, so touch and keyboard users lose
 * nothing when there is no hover.
 */
interface SolutionsSectionProps {
  title?: string;
  subtitle?: string;
  /** Section background; the industries hub sits it on white. */
  tone?: "mist" | "paper";
}

export default function SolutionsSection({
  title = "Business systems, shaped around how you work",
  subtitle = "Custom systems for the work that eats most of a growing company's week: stock, invoices, customers, training and reporting",
  tone = "mist",
}: SolutionsSectionProps) {
  const [active, setActive] = useState(0);
  const current = solutions[active];

  if (!current) return null;

  return (
    <section id="solutions" className={cn("relative scroll-mt-24 section-y", tone === "mist" ? "bg-mist" : "bg-paper")}>
      <Container>
        {/* Mobile order: heading, image, list. Desktop: image spans the left
            column, heading and list stack on the right. */}
        <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
          <SectionHeading
            align="left"
            title={title}
            subtitle={subtitle}
            className="lg:col-start-2 lg:row-start-1"
          />

          {/* Image panel */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center"
          >
            <div className="overflow-hidden rounded-3xl border border-neutral-900/[0.08] bg-white shadow-[0_30px_60px_-30px_rgba(8,30,77,0.22)]">
              <div className="flex items-center gap-1.5 border-b border-neutral-900/[0.06] px-5 py-3.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-neutral-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-neutral-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-neutral-200" />
                <span className="ml-3 truncate font-mono text-xs text-neutral-500">{`navya / ${current.label.toLowerCase()}`}</span>
              </div>
              {/* All images stay mounted and crossfade, so a hover never waits
                  on a network request mid-transition. */}
              <div className="relative aspect-[16/10]">
                {solutions.map((solution, index) => (
                  <img
                    key={solution.href}
                    src={solution.image}
                    alt=""
                    width={1600}
                    height={873}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "absolute inset-0 h-full w-full object-contain p-6 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none sm:p-10",
                      index === active ? "scale-100 opacity-100" : "scale-[0.98] opacity-0"
                    )}
                  />
                ))}
              </div>
            </div>
            <p className="mt-4 text-sm text-faint">
              <span className="font-medium text-heading">{`${current.label}.`}</span>{` ${current.description}`}
            </p>
          </motion.div>

          {/* List */}
          <div className="lg:col-start-2 lg:row-start-2">
            <motion.ul
              variants={staggerContainer(0.04)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="border-t border-neutral-900/[0.08]"
            >
              {solutions.map((solution, index) => {
                const isActive = index === active;
                return (
                  <motion.li key={solution.href} variants={fadeUp} className="border-b border-neutral-900/[0.08]">
                    <Link
                      to={solution.href}
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      className={cn(
                        "group relative -mx-3 flex items-center justify-between gap-4 rounded-xl px-3 py-4 transition-colors duration-fast ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        isActive ? (tone === "mist" ? "bg-white" : "bg-neutral-50") : "hover:bg-neutral-900/[0.02]"
                      )}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className={cn("font-mono text-xs tabular-nums transition-colors duration-fast", isActive ? "text-primary" : "text-neutral-400")}>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "font-display text-[17px] font-medium transition-colors duration-fast",
                            isActive ? "text-heading" : "text-neutral-600"
                          )}
                        >
                          {solution.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={18}
                        strokeWidth={1.5}
                        aria-hidden
                        className={cn(
                          "shrink-0 transition-[color,transform] duration-fast ease-out",
                          isActive ? "translate-x-0.5 -translate-y-0.5 text-heading" : "text-neutral-400"
                        )}
                      />
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>

            <Link
              to="/solutions"
              className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-heading underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              All solutions
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
