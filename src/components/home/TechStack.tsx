import { motion, useReducedMotion, type Variants } from "framer-motion";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { techLayers } from "@/data/techStack";
import { easeEntrance, viewportOnce } from "@/lib/animations";

/*
 * The stack drawn as a system diagram. One authored moment, played once:
 *   1. Layers assemble bottom-up, foundation first (clip-path reveal).
 *   2. A request then travels down the spine, lighting each layer's node.
 * Reduced motion: layers simply fade in and the spine is shown already drawn.
 */

const LAYER_COUNT = techLayers.length;
const LAYER_DURATION = 0.45;
const LAYER_STAGGER = 0.08;
// The request starts once the top layer has finished assembling.
const TRACE_START = (LAYER_COUNT - 1) * LAYER_STAGGER + LAYER_DURATION;
const TRACE_SEGMENT = 0.18;

const BRAND = "#1E6BFF";
const LINE = "#DEE3EC";

const layerVariants = (reduced: boolean): Variants => ({
  hidden: reduced
    ? { opacity: 0 }
    : { opacity: 0, clipPath: "inset(0% 100% 0% 0% round 12px)" },
  visible: (i: number) => ({
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0% round 12px)",
    transition: {
      duration: reduced ? 0.3 : LAYER_DURATION,
      // Bottom layer first: the stack is built from its foundation up.
      delay: reduced ? 0 : (LAYER_COUNT - 1 - i) * LAYER_STAGGER,
      ease: easeEntrance,
    },
  }),
});

const segmentVariants = (reduced: boolean): Variants => ({
  hidden: { scaleY: reduced ? 1 : 0 },
  visible: (i: number) => ({
    scaleY: 1,
    transition: reduced
      ? { duration: 0 }
      : { delay: TRACE_START + i * TRACE_SEGMENT, duration: TRACE_SEGMENT, ease: "linear" },
  }),
});

const nodeVariants = (reduced: boolean): Variants => ({
  hidden: reduced
    ? { backgroundColor: BRAND, borderColor: BRAND }
    : { backgroundColor: "#FFFFFF", borderColor: LINE, scale: 1 },
  visible: (i: number) =>
    reduced
      ? { backgroundColor: BRAND, borderColor: BRAND }
      : {
          backgroundColor: BRAND,
          borderColor: BRAND,
          scale: [1, 1.45, 1],
          transition: { delay: TRACE_START + i * TRACE_SEGMENT, duration: 0.35, ease: easeEntrance },
        },
});

export default function TechStack() {
  const reduced = useReducedMotion() ?? false;
  const layer = layerVariants(reduced);
  const segment = segmentVariants(reduced);
  const node = nodeVariants(reduced);

  return (
    <section className="relative bg-mist section-y-sm">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:items-center lg:gap-16">
          <SectionHeading
            align="left"
            title="Technologies we build with"
            subtitle="Frontend, backend, mobile, cloud and data, chosen to fit each project, not the other way around"
          />

          <motion.ol
            aria-label="Technology stack, from interface to infrastructure"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative space-y-2 pl-7"
          >
            {techLayers.map((group, i) => (
              <li key={group.label} className="relative">
                {/* Spine: node on this layer + the segment down to the next one. */}
                <motion.span
                  aria-hidden
                  custom={i}
                  variants={node}
                  className="absolute -left-[23px] top-[18.5px] z-[1] h-[9px] w-[9px] rounded-full border"
                />
                {i < LAYER_COUNT - 1 && (
                  <span
                    aria-hidden
                    className="absolute -left-[19px] top-[23px] h-[calc(100%+0.5rem)] w-px bg-line"
                  >
                    <motion.span
                      custom={i}
                      variants={segment}
                      style={{ originY: 0 }}
                      className="absolute inset-0 bg-brand"
                    />
                  </span>
                )}

                <motion.div
                  custom={i}
                  variants={layer}
                  className="group grid grid-cols-1 items-start gap-0.5 rounded-xl border border-line bg-paper px-4 py-[11px] transition-colors duration-200 hover:border-neutral-300 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-3"
                >
                  <p className="text-[13px] font-medium leading-[22px] text-faint">{group.label}</p>
                  <ul className="flex flex-wrap gap-x-4">
                    {group.items.map((tech) => (
                      <li
                        key={tech.name}
                        className="inline-flex items-center gap-1.5 text-[13px] leading-[22px] text-heading"
                      >
                        <img
                          src={tech.logo}
                          alt=""
                          loading="lazy"
                          width={16}
                          height={16}
                          className="h-4 w-4 object-contain brightness-75 grayscale transition-[filter] duration-200 group-hover:brightness-100 group-hover:grayscale-0"
                        />
                        {tech.name}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </li>
            ))}
          </motion.ol>
        </div>
      </Container>
    </section>
  );
}
