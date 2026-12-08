import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import IllustratedCard from "@/components/common/IllustratedCard";
import { serviceGridItems } from "@/data/services";
import { staggerContainer, viewportOnce } from "@/lib/animations";

export default function ServicesOverview() {
  return (
    <section className="relative bg-paper section-y">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            title="Software, cloud and IT services"
            subtitle="From custom software to cloud infrastructure and IT consulting, with support after launch"
          />
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-2 text-[15px] font-medium text-heading underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            All services
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
          </Link>
        </div>

        <motion.ul
          variants={staggerContainer(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6"
        >
          {serviceGridItems.map((service) => (
            <IllustratedCard
              key={service.title}
              href={service.href}
              image={service.image}
              title={service.title}
              description={service.description}
              icon={service.icon}
              tags={service.features}
            />
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
