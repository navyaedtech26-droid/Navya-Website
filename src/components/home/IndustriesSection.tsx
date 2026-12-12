import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { industries } from "@/data/industries";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";

// Desktop mosaic on a 12-col grid: rows alternate 2-up (7+5 / 5+7, taller)
// and 3-up (4+4+4, shorter). Repeats for any count; 10 items = 2·3·2·3.
const SPANS = [
  "lg:col-span-7 lg:h-[24rem]",
  "lg:col-span-5 lg:h-[24rem]",
  "lg:col-span-4 lg:h-[18rem]",
  "lg:col-span-4 lg:h-[18rem]",
  "lg:col-span-4 lg:h-[18rem]",
  "lg:col-span-5 lg:h-[24rem]",
  "lg:col-span-7 lg:h-[24rem]",
  "lg:col-span-4 lg:h-[18rem]",
  "lg:col-span-4 lg:h-[18rem]",
  "lg:col-span-4 lg:h-[18rem]",
];

/** The homepage's one dark section: full-bleed photo tiles on brand navy. */
export default function IndustriesSection() {
  return (
    <section className="relative bg-primary section-y">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="dark"
            align="left"
            title="Industries we build for"
            subtitle="From hospitals and schools to retail, hotels and NGOs, with systems shaped around how each one works"
          />
          <Link
            to="/industries"
            className="group inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full border border-white/20 px-5 text-[15px] font-medium text-white transition-[background-color,border-color] duration-fast ease-out hover:border-white/40 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary lg:self-auto"
          >
            All industries
            <ArrowRight
              size={16}
              strokeWidth={1.75}
              aria-hidden
              className="transition-transform duration-fast ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>

        <motion.ul
          variants={staggerContainer(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5"
        >
          {industries.map((industry, i) => (
            <motion.li key={industry.slug} variants={fadeUp} className={SPANS[i % SPANS.length]}>
              <Link
                to={`/industries/${industry.slug}`}
                className="group relative isolate flex aspect-[4/5] h-full flex-col justify-end overflow-hidden rounded-2xl bg-bg-deep ring-1 ring-inset ring-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:aspect-[4/3] lg:aspect-auto"
              >
                {industry.image && (
                  <img
                    src={encodeURI(industry.image)}
                    alt=""
                    width={1600}
                    height={1067}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                )}
                {/* Legibility scrim, darker at the foot where the text sits. */}
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-gradient-to-t from-bg-deep/95 from-0% via-bg-deep/70 via-30% to-bg-deep/0 to-70% transition-opacity duration-500 ease-out group-hover:opacity-90"
                />

                <span
                  aria-hidden
                  className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-bg-deep/55 text-white transition-[background-color,border-color,color,transform] duration-300 ease-out group-hover:border-white group-hover:bg-white group-hover:text-primary motion-reduce:transition-none sm:right-4 sm:top-4 sm:h-10 sm:w-10"
                >
                  <ArrowUpRight size={18} strokeWidth={1.75} />
                </span>

                <div className="p-4 sm:p-6">
                  <h3
                    className={cn(
                      "font-display text-base font-semibold leading-tight tracking-tight text-white sm:text-xl",
                      SPANS[i % SPANS.length].includes("24rem") && "lg:text-2xl"
                    )}
                  >
                    {industry.title}
                  </h3>
                  <p className="mt-2 hidden max-w-[44ch] text-sm leading-relaxed text-white/85 sm:block">
                    {industry.description}
                  </p>
                </div>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
