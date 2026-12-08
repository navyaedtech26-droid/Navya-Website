import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import Container from "@/components/common/Container";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

interface RelatedLinkItem {
  href: string;
  /** Kept for call-site compatibility; cards no longer render icons. */
  icon?: LucideIcon;
  color?: string;
  title: string;
  description: string;
}

export interface RelatedLinkGroup {
  title: string;
  /** Appended to the title as plain text (no colour). Optional. */
  highlight?: string;
  subtitle: string;
  /** Kept for call-site compatibility; the whole card is the link. */
  linkLabel?: string;
  items: RelatedLinkItem[];
}

/**
 * Shared "keep exploring" cross-links at the bottom of every service,
 * solution and industry page. Each page passes a curated set of genuinely
 * related pages for topical relevance, not every page site-wide.
 */
export default function RelatedLinksSection({ groups }: { groups: RelatedLinkGroup[] }) {
  const visibleGroups = groups.filter((group) => group.items.length > 0);
  if (visibleGroups.length === 0) return null;

  return (
    <section className="relative bg-mist py-16 md:py-20">
      <Container className="flex flex-col gap-14 md:gap-16">
        {visibleGroups.map((group) => {
          const heading = [group.title, group.highlight].filter(Boolean).join(" ");
          return (
            <div key={heading}>
              <h2 className="font-display text-2xl font-medium text-heading sm:text-[1.75rem]">{heading}</h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-faint">{group.subtitle}</p>
              <motion.ul
                variants={staggerContainer(0.05)}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {group.items.map((item) => (
                  <motion.li key={item.href} variants={fadeUp}>
                    <Link
                      to={item.href}
                      className="group flex h-full flex-col rounded-2xl border border-neutral-900/[0.08] bg-paper p-6 transition-colors duration-fast ease-out hover:border-neutral-900/[0.16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-lg font-medium text-heading">{item.title}</h3>
                        <ArrowUpRight
                          size={18}
                          strokeWidth={1.5}
                          aria-hidden
                          className="mt-1 shrink-0 text-neutral-400 transition-[color,transform] duration-fast ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-heading"
                        />
                      </div>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-faint">{item.description}</p>
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          );
        })}
      </Container>
    </section>
  );
}
