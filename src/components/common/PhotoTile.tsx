import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PhotoTileProps {
  href: string;
  image?: string;
  title: string;
  /** Optional second line, shown on larger tiles. */
  subtitle?: string;
  /** "sm" for dense rows, "lg" for featured tiles in a bento grid. */
  size?: "sm" | "lg";
  className?: string;
}

/** A photograph with its title set on a bottom gradient. Used for industry links. */
export default function PhotoTile({ href, image, title, subtitle, size = "sm", className }: PhotoTileProps) {
  const large = size === "lg";
  return (
    <Link
      to={href}
      className={cn(
        "group relative isolate flex h-full min-h-[180px] flex-col justify-end overflow-hidden rounded-2xl bg-bg-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        large ? "aspect-[16/10] sm:aspect-auto sm:min-h-[340px]" : "aspect-[4/5]",
        className
      )}
    >
      {image && (
        <img
          src={encodeURI(image)}
          alt=""
          width={1600}
          height={1067}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      )}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#061637]/95 via-[#061637]/40 to-[#061637]/0 transition-opacity duration-300 group-hover:opacity-90"
      />
      <div className={cn("flex items-end justify-between gap-3", large ? "p-6 sm:p-8" : "p-4")}>
        <div className="min-w-0">
          <h3
            className={cn(
              "font-display font-semibold leading-snug text-white [text-wrap:balance]",
              large ? "text-xl sm:text-2xl" : "text-[15px] sm:text-base"
            )}
          >
            {title}
          </h3>
          {large && subtitle && <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-white/75">{subtitle}</p>}
        </div>
        <span
          aria-hidden
          className={cn(
            "inline-flex shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-[background-color,transform] duration-fast ease-out group-hover:bg-white group-hover:text-heading",
            large ? "h-10 w-10" : "h-8 w-8"
          )}
        >
          <ArrowUpRight size={large ? 18 : 16} strokeWidth={1.75} />
        </span>
      </div>
    </Link>
  );
}
