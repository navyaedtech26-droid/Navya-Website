import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { industries } from "@/data/industries";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

export default function IndustriesSection() {
  return (
    <section className="relative bg-paper section-y">
      <Container>
        <SectionHeading
          align="left"
          title="Industries we build for"
          subtitle="From hospitals and schools to retail, hotels and NGOs, with systems shaped around how each one works"
        />

        <motion.ul
          variants={staggerContainer(0.04)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:mt-16 lg:grid-cols-5 lg:gap-x-6"
        >
          {industries.map((industry) => (
            <motion.li key={industry.slug} variants={fadeUp}>
              <Link
                to={`/industries/${industry.slug}`}
                className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-neutral-900/[0.08] bg-neutral-100">
                  {industry.image && (
                    // Native lazy <img> so the photos only load near the viewport.
                    <img
                      src={industry.image}
                      alt=""
                      // Intrinsic size hint (photos are ~3:2); the box is a
                      // fixed aspect with object-cover, so this only lets the
                      // browser reserve space before the image decodes.
                      width={1600}
                      height={1067}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-opacity duration-fast ease-out group-hover:opacity-90"
                    />
                  )}
                </div>
                <h3 className="mt-4 font-display text-base font-medium text-heading underline-offset-4 group-hover:underline sm:text-lg">
                  {industry.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-faint">{industry.description}</p>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
