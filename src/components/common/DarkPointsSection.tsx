import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import Container from "@/components/common/Container";
import { splitPoint } from "@/lib/copy";
import { cn } from "@/lib/utils";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

/**
 * The grid draws hairlines with gap-px over a tinted background, so an empty
 * cell would show as a lighter block. Stretch the last item over whatever the
 * final row leaves (2 columns on sm, 3 on lg).
 */
function fillLastRow(index: number, count: number) {
  if (index !== count - 1) return undefined;
  const sm = count % 2 === 1 ? "sm:col-span-2" : "";
  const lg = count % 3 === 1 ? "lg:col-span-3" : count % 3 === 2 ? "lg:col-span-2" : "lg:col-span-1";
  return cn(sm, lg);
}

interface DarkPointsSectionProps {
  title: string;
  intro?: string;
  /** "Title: body" strings, split with splitPoint. */
  points: string[];
}

/**
 * The one dark section on the service, solution and industry templates. Used
 * for "where the return comes from", which is the argument a buyer forwards,
 * so it gets the strongest contrast on the page.
 */
export default function DarkPointsSection({ title, intro, points }: DarkPointsSectionProps) {
  return (
    <section className="relative isolate overflow-hidden bg-primary py-20 md:py-28">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_10%_0%,rgba(30,107,255,0.18),transparent_70%)]"
      />
      <Container>
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-16"
        >
          <motion.h2 variants={fadeUp} className="type-heading-l max-w-xl text-white [text-wrap:balance]">
            {title}
          </motion.h2>
          {intro && (
            <motion.p variants={fadeUp} className="max-w-xl text-lg leading-[1.75] text-white/75">
              {intro}
            </motion.p>
          )}
        </motion.div>

        <motion.ul
          variants={staggerContainer(0.07, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3"
        >
          {points.map((point, index) => {
            const { title: pointTitle, body } = splitPoint(point);
            return (
              <motion.li
                key={point}
                variants={fadeUp}
                className={cn("flex flex-col bg-primary p-6 lg:p-8", fillLastRow(index, points.length))}
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.08] text-white">
                  <TrendingUp size={18} strokeWidth={1.5} aria-hidden />
                </span>
                {pointTitle && <h3 className="mt-5 font-display text-lg font-semibold text-white">{pointTitle}</h3>}
                <p className="mt-2 text-[15px] leading-[1.75] text-white/75">{body}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </section>
  );
}
