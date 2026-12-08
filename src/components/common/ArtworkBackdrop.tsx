import { cn } from "@/lib/utils";

interface ArtworkBackdropProps {
  src: string;
  width: number;
  height: number;
  /**
   * "left": text on the left, artwork shows through on the right.
   * "photo": like "left" but lighter on the right, so real photographs keep their colour.
   * "even": uniform scrim for wide content.
   */
  scrim?: "left" | "photo" | "even";
  /**
   * Most of the dark artwork in public/ (home1-3, about, contact, services)
   * carries an image generator's sparkle mark in its bottom-right corner.
   * Scaling from the top-left pushes that corner outside the frame. Set false
   * only for clean files such as real photos or home/homecta.avif.
   */
  cropWatermark?: boolean;
  /** Above-the-fold heroes load eagerly with high priority. */
  priority?: boolean;
  /** Extra classes for the <img>, e.g. an object-position. */
  imageClassName?: string;
}

/**
 * Full-bleed background image with a navy scrim, for image bands and photo
 * heroes. Place inside a `relative isolate overflow-hidden` section.
 */
export default function ArtworkBackdrop({
  src,
  width,
  height,
  scrim = "left",
  cropWatermark = true,
  priority = false,
  imageClassName,
}: ArtworkBackdropProps) {
  return (
    <>
      <img
        src={encodeURI(src)}
        alt=""
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        // Lowercase: this React version warns on the camelCase prop.
        {...(priority ? { fetchpriority: "high" } : {})}
        className={cn(
          "absolute inset-0 -z-20 h-full w-full object-cover",
          cropWatermark ? "origin-top-left scale-[1.18] object-left-top" : "object-center",
          imageClassName
        )}
      />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10",
          scrim === "left" &&
            "bg-[linear-gradient(90deg,#061637_0%,rgba(6,22,55,0.9)_40%,rgba(6,22,55,0.5)_75%,rgba(6,22,55,0.3)_100%)]",
          scrim === "photo" &&
            "bg-[linear-gradient(90deg,rgba(6,22,55,0.94)_0%,rgba(6,22,55,0.82)_38%,rgba(6,22,55,0.35)_70%,rgba(6,22,55,0.12)_100%)]",
          scrim === "even" && "bg-[#061637]/75"
        )}
      />
      {/* Below lg the text runs the full width, over the light end of the
          gradient, so add an even layer to keep it at AA contrast. */}
      {scrim !== "even" && <div aria-hidden className="absolute inset-0 -z-10 bg-[#061637]/55 lg:hidden" />}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-[#061637] to-transparent" />
    </>
  );
}
