import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { Faq } from "@/data/faqs";

interface FaqSectionProps {
  /** @deprecated Renders nothing; kept so existing call sites compile. */
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  items: Faq[];
  /** "light" (default) or legacy "dark" heading colours. */
  tone?: "dark" | "light";
  /** Optional explicit section background, e.g. "bg-mist". */
  className?: string;
}

// Shared FAQ, used on Home, Contact, Services and the service/industry
// templates. Heading on the left, questions as hairline rows on the right.
// Answers appear with a short fade; height is not animated.
export default function FaqSection({ title, highlight, subtitle, items, tone = "light", className }: FaqSectionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className={cn("relative bg-paper py-16 md:py-24", className)}>
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <SectionHeading
            align="left"
            title={title}
            highlight={highlight}
            subtitle={subtitle}
            tone={tone}
            className="lg:sticky lg:top-28 lg:self-start"
          />

          <motion.ul
            variants={staggerContainer(0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="divide-y divide-neutral-900/[0.08] border-y border-neutral-900/[0.08]"
          >
            {items.map((faq, i) => {
              const isOpen = open === i;
              const panelId = `faq-panel-${i}`;
              return (
                <motion.li key={faq.question} variants={fadeUp}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group flex w-full items-start justify-between gap-6 rounded-lg py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span className="font-display text-base font-medium text-heading sm:text-lg">{faq.question}</span>
                      <Plus
                        size={18}
                        strokeWidth={1.5}
                        aria-hidden
                        className={cn(
                          "mt-1 shrink-0 text-neutral-500 transition-transform duration-base ease-out group-hover:text-heading",
                          isOpen && "rotate-45 text-heading"
                        )}
                      />
                    </button>
                  </h3>
                  {/* Closed answers stay in the DOM behind `hidden` instead of
                      unmounting: the prerendered HTML then carries every answer
                      for crawlers that don't click, and matches the FAQPage
                      JSON-LD. Re-keying on open replays the fade each time. */}
                  <div id={panelId} hidden={!isOpen}>
                    <motion.div
                      key={isOpen ? "open" : "closed"}
                      initial={isOpen ? { opacity: 0, y: -4 } : false}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="max-w-2xl pb-6 pr-10 text-base leading-relaxed text-faint">{faq.answer}</p>
                    </motion.div>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </Container>
    </section>
  );
}
