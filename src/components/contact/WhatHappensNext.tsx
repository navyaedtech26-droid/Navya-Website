import { motion } from "framer-motion";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { sectionY } from "@/components/common/SplitSection";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";

// Built only from commitments the owner has confirmed (see src/data/commitments.ts).
const steps = [
  { step: "01", title: "We reply within 24 hours", text: "You hear back within a day with a time for a short discovery call" },
  {
    step: "02",
    title: "A discovery call",
    text: "We learn about your goals and answer your questions. No obligation, and we sign an NDA first if you need one",
  },
  { step: "03", title: "A plan with milestones", text: "You get a timeline broken into clear milestones before any work begins" },
  { step: "04", title: "Build and support", text: "We build in steps you can see, then keep supporting it after launch" },
];

export default function WhatHappensNext() {
  return (
    <section className={cn("relative bg-mist", sectionY)}>
      <Container>
        <SectionHeading align="left" title="What happens after you get in touch" />
        <motion.ol
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((s) => (
            <motion.li key={s.step} variants={fadeUp} className="border-t border-neutral-900/[0.12] pt-5">
              <span className="font-mono text-xs tabular-nums text-neutral-500">{s.step}</span>
              <h3 className="mt-3 font-display text-base font-medium text-heading">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-faint">{s.text}</p>
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </section>
  );
}
