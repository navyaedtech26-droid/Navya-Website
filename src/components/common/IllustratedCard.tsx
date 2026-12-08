import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { fadeUp } from "@/lib/animations";

interface IllustratedCardProps {
  href: string;
  /** White-background illustration from public/vector or public/vectors1 (about 16:9). */
  image: string;
  title: string;
  description: string;
  icon?: LucideIcon;
  /** Up to three short tags, shown from the sm breakpoint up. */
  tags?: string[];
}

/**
 * Link card with an illustration on top. On phones it collapses to a
 * thumbnail row so a list of nine does not turn into a 4,000px scroll.
 * Render inside a motion list with staggered `visible` variants.
 */
export default function IllustratedCard({ href, image, title, description, icon: Icon, tags = [] }: IllustratedCardProps) {
  return (
    <motion.li variants={fadeUp}>
      <Link
        to={href}
        className="group flex h-full flex-row overflow-hidden rounded-2xl border border-neutral-900/[0.08] bg-paper shadow-[0_1px_2px_rgba(16,21,42,0.04)] transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:border-neutral-900/[0.14] hover:shadow-[0_18px_40px_-18px_rgba(8,30,77,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:flex-col"
      >
        <div className="relative w-24 shrink-0 overflow-hidden border-r border-neutral-900/[0.06] bg-white sm:aspect-[16/9] sm:w-auto sm:border-b sm:border-r-0">
          <img
            src={encodeURI(image)}
            alt=""
            width={1600}
            height={873}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              {Icon && (
                <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/[0.06] text-primary sm:inline-flex">
                  <Icon size={18} strokeWidth={1.75} aria-hidden />
                </span>
              )}
              <h3 className="font-display text-base font-semibold leading-snug text-heading [text-wrap:balance] sm:text-lg">
                {title}
              </h3>
            </div>
            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              aria-hidden
              className="mt-0.5 shrink-0 text-neutral-400 transition-[color,transform] duration-fast ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-heading sm:mt-2"
            />
          </div>
          <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-faint sm:mt-3 sm:text-[15px]">{description}</p>
          {tags.length > 0 && (
            <ul className="mt-auto hidden flex-wrap gap-1.5 pt-5 sm:flex" aria-label={`${title} includes`}>
              {tags.slice(0, 3).map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-neutral-900/[0.08] bg-neutral-50 px-2 py-1 text-xs text-neutral-600"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
      </Link>
    </motion.li>
  );
}
