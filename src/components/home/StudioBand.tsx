import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, FileLock2, MapPin } from "lucide-react";
import Container from "@/components/common/Container";
import ArtworkBackdrop from "@/components/common/ArtworkBackdrop";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

// Facts only: the address and hours already appear on /contact, and NDAs are
// a confirmed commitment (src/data/commitments.ts).
const FACTS = [
  { icon: MapPin, label: "Based in Gwarko, Lalitpur" },
  { icon: Clock, label: "Monday to Friday, 10:00 to 18:00 NPT" },
  { icon: FileLock2, label: "NDA signed before you share anything sensitive" },
];

/**
 * Full-bleed image band between the services grid and the solutions section.
 * The artwork is pushed back under a navy gradient so it reads as texture
 * behind the statement, not as a neon poster.
 */
export default function StudioBand() {
  return (
    <section className="relative isolate overflow-hidden bg-bg-deep">
      <ArtworkBackdrop src="/home/home3.avif" width={1376} height={768} />

      <Container className="py-24 md:py-32 lg:py-36">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-2xl"
        >
          <motion.p variants={fadeUp} className="font-mono text-xs uppercase tracking-[0.18em] text-white/60">
            Kathmandu Valley, Nepal
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            A software studio in Lalitpur, building for businesses across Nepal
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            Custom software, business systems and cloud work from one team, from the first call to long after
            launch.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              to="/about"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-5 text-[15px] font-medium text-heading transition-[background-color,transform] duration-fast ease-out hover:bg-neutral-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-bg-deep"
            >
              About the studio
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
            <Link
              to="/contact"
              className="text-[15px] font-medium text-white/80 underline-offset-4 transition-colors duration-fast ease-out hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Get in touch
            </Link>
          </motion.div>
        </motion.div>

        <motion.ul
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3 lg:mt-20"
        >
          {FACTS.map((fact) => (
            <motion.li
              key={fact.label}
              variants={fadeUp}
              className="flex items-center gap-3 bg-[#061637]/90 px-5 py-4 text-sm text-white/80"
            >
              <fact.icon size={18} strokeWidth={1.5} className="shrink-0 text-white/50" aria-hidden />
              {fact.label}
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
