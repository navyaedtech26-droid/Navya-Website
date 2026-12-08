import { motion, useReducedMotion } from "framer-motion";
import { Check, ListChecks } from "lucide-react";
import { easeEntrance, viewportOnce } from "@/lib/animations";

interface ProjectChecklistProps {
  /** Page title, shown as the project name. */
  title: string;
  /** The page's own implementation deliverables. */
  items: string[];
}

/**
 * Code-built visual for the "What happens during the build" section: the
 * page's real deliverables drawn as a project checklist that ticks itself off
 * as it scrolls in. Two offset sheets behind it give it physical depth.
 */
export default function ProjectChecklist({ title, items }: ProjectChecklistProps) {
  const reduce = useReducedMotion();
  const step = 0.14;

  return (
    <div className="relative mx-auto max-w-xl px-2 py-4 sm:px-4">
      <div aria-hidden className="absolute inset-x-8 bottom-0 top-8 rotate-[3deg] rounded-2xl border border-neutral-900/[0.06] bg-white/70" />
      <div aria-hidden className="absolute inset-x-5 bottom-2 top-5 -rotate-[2deg] rounded-2xl border border-neutral-900/[0.06] bg-white/85" />

      <div className="relative overflow-hidden rounded-2xl border border-neutral-900/[0.08] bg-white shadow-[0_30px_60px_-30px_rgba(8,30,77,0.3)]">
        <div className="flex items-center gap-3 border-b border-neutral-900/[0.06] px-5 py-4 sm:px-6">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <ListChecks size={18} strokeWidth={1.75} aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="font-display text-[15px] font-semibold text-heading">Project checklist</p>
            <p className="truncate text-xs text-neutral-500">{title}</p>
          </div>
        </div>

        <ul className="divide-y divide-neutral-900/[0.06] px-5 sm:px-6">
          {items.map((item, index) => (
            <li key={item} className="flex items-start gap-3 py-3.5">
              <motion.span
                aria-hidden
                initial={reduce ? false : { backgroundColor: "rgba(8,30,77,0)", borderColor: "rgba(16,21,42,0.18)" }}
                whileInView={{ backgroundColor: "rgba(8,30,77,1)", borderColor: "rgba(8,30,77,1)" }}
                viewport={viewportOnce}
                transition={{ delay: 0.3 + index * step, duration: 0.25, ease: easeEntrance }}
                className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-white"
              >
                <motion.span
                  initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={viewportOnce}
                  transition={{ delay: 0.35 + index * step, duration: 0.2, ease: easeEntrance }}
                  className="inline-flex"
                >
                  <Check size={12} strokeWidth={3} />
                </motion.span>
              </motion.span>
              <span className="text-[15px] leading-relaxed text-heading">{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 border-t border-neutral-900/[0.06] bg-neutral-50 px-5 py-3.5 sm:px-6">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-900/[0.08]">
            <motion.div
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={viewportOnce}
              transition={{ delay: 0.3, duration: 0.3 + items.length * step, ease: easeEntrance }}
              className="h-full origin-left rounded-full bg-primary"
            />
          </div>
          <span className="font-mono text-xs tabular-nums text-neutral-600">
            {items.length}/{items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
