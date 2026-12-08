import { Check } from "lucide-react";
import StaircaseMediaHero from "@/components/common/StaircaseMediaHero";
import type { ServicePage } from "@/types";

interface ServiceHeroProps {
  data: ServicePage;
}

/**
 * Hero shared by every /services/* and /solutions/* page using the Quantico
 * staircase + #15BCDF + #F2F1F0 stage layout while keeping each page's image.
 */
export default function ServiceHero({ data }: ServiceHeroProps) {
  const isSolution = data.category === "solution";
  const sectionLabel = isSolution ? "Solutions" : "Services";
  const benefits = data.overview?.benefits ?? [];

  return (
    <StaircaseMediaHero
      breadcrumb={[
        { label: sectionLabel, href: isSolution ? "/solutions" : "/services" },
        { label: data.title },
      ]}
      title={data.title}
      highlight={data.highlight}
      intro={data.heroSubtitle}
      image={data.heroImage}
      imageAlt={`Illustration: ${data.title.toLowerCase()}`}
      imageWidth={1600}
      imageHeight={873}
      imageTreatment="multiply"
      fallbackAside={
        benefits.length > 0 ? (
          <div className="rounded-2xl border border-neutral-900/[0.08] bg-white/80 p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6b6f72]">What you get</p>
            <ul className="mt-4 divide-y divide-neutral-900/[0.08]">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                  <Check size={16} strokeWidth={1.75} className="mt-1 shrink-0 text-[#15bcdf]" aria-hidden />
                  <span className="text-[15px] leading-relaxed text-[#2b3033]">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : undefined
      }
    />
  );
}
