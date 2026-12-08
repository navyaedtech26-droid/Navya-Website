import { motion } from "framer-motion";
import { KeyRound, RefreshCw, ShieldCheck } from "lucide-react";
import Container from "@/components/common/Container";
import { commitments, type Commitment } from "@/data/commitments";
import { easeEntrance, fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

/**
 * One section for "how we work" and "what you can count on". It replaced
 * FeaturesSection + TrustAssuranceSection, which repeated each other (post-launch
 * support appeared in both). Each step lists the confirmed commitments that
 * apply to it, pulled by id from src/data/commitments.ts so no new promise can
 * slip in here.
 */
interface Step {
  title: string;
  text: string;
  promises: Commitment["id"][];
}

const STEPS: Step[] = [
  {
    title: "First conversation",
    text: "Tell us what is slowing your operations down. We set up a short discovery call that is only about understanding the problem.",
    promises: ["reply", "no-obligation", "nda"],
  },
  {
    title: "Plan and milestones",
    text: "After discovery you get a plan broken into milestones, so you can see what arrives when and what each stage covers.",
    promises: ["timeline"],
  },
  {
    title: "Build in steps",
    text: "You get working features early and often, and we adjust as your feedback comes in. The architecture is planned for growth and new integrations from the start.",
    promises: [],
  },
  {
    title: "Launch and support",
    text: "We deploy, then monitor, maintain and extend the system once it is live, so it keeps up as your business changes.",
    promises: ["support"],
  },
];

// Baseline on every build. Kept from the old "What you can count on" section;
// these were on the site before and are standard practice, not track record.
const BASELINE = [
  { icon: ShieldCheck, text: "SSL-secured hosting and deployment" },
  { icon: KeyRound, text: "Role-based access, so sensitive data reaches only the right people" },
  { icon: RefreshCw, text: "Current, actively maintained frameworks" },
];

const byId = new Map(commitments.map((c) => [c.id, c]));

export default function HowWeWorkSection() {
  return (
    <section id="how-we-work" className="relative isolate scroll-mt-24 overflow-hidden bg-primary section-y">
      {/* Quiet depth: one soft light pool and a faint grid, no glow effects. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_85%_0%,rgba(30,107,255,0.16),transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <Container>
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16"
        >
          <motion.h2 variants={fadeUp} className="type-heading-l max-w-xl text-white">
            How a project runs with us
          </motion.h2>
          <motion.p variants={fadeUp} className="max-w-xl text-lg leading-relaxed text-white/70">
            Four steps from your first message to a system that keeps running, and what we commit to at each one.
            We are a young studio, so instead of big numbers, these are the promises we keep.
          </motion.p>
        </motion.div>

        <div className="relative mt-16 lg:mt-20">
          {/* Timeline rail (desktop). Drawn with scaleX so it stays on the compositor. */}
          <motion.div
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 1.1, ease: easeEntrance }}
            className="absolute left-0 right-0 top-[7px] hidden h-px origin-left bg-white/20 lg:block"
          />

          <motion.ol
            variants={staggerContainer(0.12, 0.15)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
          >
            {STEPS.map((step, index) => (
              <motion.li key={step.title} variants={fadeUp} className="relative flex flex-col border-l border-white/15 pl-6 lg:border-l-0 lg:pl-0">
                <span
                  aria-hidden
                  className="absolute -left-[7px] top-0 h-[13px] w-[13px] rounded-full border-2 border-white/80 bg-primary lg:static lg:block"
                />
                <span className="font-mono text-xs tabular-nums tracking-wider text-white/50 lg:mt-6">
                  Step {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/70">{step.text}</p>

                {step.promises.length > 0 && (
                  <ul className="mt-5 space-y-2" aria-label="What we commit to">
                    {step.promises.map((id) => {
                      const promise = byId.get(id);
                      if (!promise) return null;
                      return (
                        <li key={id} className="flex items-start gap-2 text-sm text-white/90">
                          <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                          {promise.title}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </motion.li>
            ))}
          </motion.ol>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 rounded-2xl border border-white/10 bg-white/[0.04] p-6 lg:mt-20 lg:p-8"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">On every build</p>
          <ul className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-8">
            {BASELINE.map((item) => (
              <li key={item.text} className="flex items-start gap-3 text-[15px] leading-relaxed text-white/80">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.08] text-white">
                  <item.icon size={18} strokeWidth={1.5} aria-hidden />
                </span>
                <span className="pt-1.5">{item.text}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </Container>
    </section>
  );
}
