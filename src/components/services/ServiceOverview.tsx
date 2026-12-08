import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Container from "@/components/common/Container";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

interface ServiceOverviewProps {
  data: {
    whatIsIt: string;
    whoNeedsIt: string;
    businessValue: string;
    benefits: string[];
  };
  /** The hero showed the benefits itself (no illustration), so skip them here. */
  benefitsInHero?: boolean;
}

// Three short answers on the left, the "What you get" list on the right.
export default function ServiceOverview({ data, benefitsInHero = false }: ServiceOverviewProps) {
  const items = [
    { label: "What it is", text: data.whatIsIt },
    { label: "Who it is for", text: data.whoNeedsIt },
    { label: "What it is worth", text: data.businessValue },
  ];
  const showBenefits = !benefitsInHero && data.benefits.length > 0;

  return (
    <section className="relative bg-mist py-16 md:py-24">
      <Container>
        <div
          className={
            showBenefits ? "grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16" : undefined
          }
        >
          <motion.dl
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className={
              showBenefits
                ? "divide-y divide-neutral-900/[0.08] border-y border-neutral-900/[0.08]"
                : "grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-3"
            }
          >
            {items.map((item) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                className={
                  showBenefits
                    ? "grid grid-cols-1 gap-2 py-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8"
                    : "border-t border-neutral-900/[0.08] pt-6"
                }
              >
                <dt className="font-display text-lg font-medium text-heading">{item.label}</dt>
                <dd className="text-base leading-[1.75] text-faint">{item.text}</dd>
              </motion.div>
            ))}
          </motion.dl>

          {showBenefits && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="self-start rounded-2xl border border-neutral-900/[0.08] bg-paper p-6 shadow-[0_1px_2px_rgba(16,21,42,0.04)] sm:p-8 lg:sticky lg:top-28"
            >
              <h2 className="font-display text-xl font-semibold text-heading">What you get</h2>
              <ul className="mt-5 space-y-4">
                {data.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                      <Check size={12} strokeWidth={2.5} aria-hidden />
                    </span>
                    <span className="text-[15px] leading-relaxed text-heading">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  );
}
