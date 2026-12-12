import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { serviceGridItems } from "@/data/services";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const lead = serviceGridItems.find((s) => s.highlight) ?? serviceGridItems[0];
const rest = serviceGridItems.filter((s) => s !== lead);

/**
 * Capability lattice: one lead service as a 2×2 tile, the rest as compact
 * cells, all sharing 1px hairlines (gap-px over a line-coloured backdrop)
 * instead of floating cards. Phones get thumbnail rows to keep the scroll short.
 */
export default function ServicesOverview() {
  const LeadIcon = lead.icon;
  return (
    <section className="relative bg-paper section-y">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            title="Software, cloud and IT services"
            subtitle="From custom software to cloud infrastructure and IT consulting, with support after launch"
          />
          <Link
            to="/services"
            className="group inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full border border-neutral-900/[0.12] px-5 text-[15px] font-medium text-heading transition-[background-color,border-color] duration-fast ease-out hover:border-neutral-900/25 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 lg:self-auto"
          >
            All {serviceGridItems.length} services
            <ArrowRight
              size={16}
              strokeWidth={1.75}
              aria-hidden
              className="transition-transform duration-fast ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>

        <motion.ul
          variants={staggerContainer(0.04)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line shadow-[0_1px_2px_rgba(16,21,42,0.04),0_24px_48px_-32px_rgba(8,30,77,0.25)] sm:mt-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {/* Lead tile */}
          <motion.li variants={fadeUp} className="md:col-span-2 lg:row-span-2">
            <Link
              to={lead.href}
              className="group relative flex h-full flex-col bg-paper transition-colors duration-300 ease-out hover:bg-mist focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
            >
              <div className="relative overflow-hidden bg-white">
                <img
                  src={encodeURI(lead.image)}
                  alt=""
                  width={1600}
                  height={873}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:p-8 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="flex flex-1 flex-col border-t border-line p-6 sm:p-8">
                <div className="flex items-start justify-between gap-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                      <LeadIcon size={18} strokeWidth={1.75} aria-hidden />
                    </span>
                    <h3 className="font-display text-xl font-semibold leading-tight tracking-tight text-heading sm:text-2xl">
                      {lead.title}
                    </h3>
                  </div>
                  <span
                    aria-hidden
                    className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-900/[0.12] text-heading transition-[background-color,border-color,color] duration-300 ease-out group-hover:border-primary group-hover:bg-primary group-hover:text-white sm:inline-flex"
                  >
                    <ArrowUpRight size={18} strokeWidth={1.75} />
                  </span>
                </div>
                <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-faint sm:text-base">{lead.description}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label={`${lead.title} includes`}>
                  {lead.features.map((f) => (
                    <li
                      key={f}
                      className="rounded-full border border-neutral-900/[0.08] bg-white px-3 py-1 text-[13px] text-neutral-700"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          </motion.li>

          {rest.map((service) => (
            <motion.li key={service.title} variants={fadeUp}>
              <Link
                to={service.href}
                className="group relative flex h-full flex-row items-center gap-4 bg-paper p-4 transition-colors duration-300 ease-out hover:bg-mist focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand sm:flex-col sm:items-stretch sm:gap-0 sm:p-0"
              >
                <div className="w-24 shrink-0 overflow-hidden rounded-lg border border-line bg-white sm:w-auto sm:rounded-none sm:border-0 sm:border-b">
                  <img
                    src={encodeURI(service.image)}
                    alt=""
                    width={1600}
                    height={873}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-contain p-1.5 transition-transform duration-700 ease-out sm:aspect-[16/9] sm:p-5 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-base font-semibold leading-snug text-heading sm:text-lg">
                      {service.title}
                    </h3>
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.5}
                      aria-hidden
                      className="mt-0.5 shrink-0 text-neutral-400 transition-[color,transform] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-heading motion-reduce:transition-none sm:mt-1"
                    />
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-faint sm:mt-2">{service.description}</p>
                </div>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
