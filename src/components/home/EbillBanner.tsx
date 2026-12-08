import { useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarDays, Landmark, WifiOff } from "lucide-react";
import Container from "@/components/common/Container";
import "./ebillBanner.css";

const EBILL_ORIGIN = "https://ebill.navyaedtech.com";
const UTM_PARAMS =
  "utm_source=navyaedtech&utm_medium=referral&utm_campaign=homepage_banner";

function ebillUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${EBILL_ORIGIN}${normalized}?${UTM_PARAMS}`;
}

const CHIPS = [
  { icon: Landmark, label: "IRD CBMS sync" },
  { icon: WifiOff, label: "Works offline" },
  { icon: CalendarDays, label: "B.S. & A.D. dates" },
];

export default function EbillBanner() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const [revealState, setRevealState] = useState<"visible" | "staged">("visible");

  useEffect(() => {
    const el = bannerRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) return;

    setRevealState("staged");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealState("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="ebill-nepal"
      aria-labelledby="ebill-banner-title"
      className="scroll-mt-24 bg-paper py-8 md:py-12"
    >
      <Container>
        <div
          ref={bannerRef}
          className={`ebill-banner ebill-banner-anim ${
            revealState === "staged" ? "ebill-banner-staged" : "ebill-banner-visible"
          }`}
        >
          {/* Decorative watermark — hidden below 640px */}
          <img
            src="/brand/ebill/ebill-nepal-mark.svg"
            alt=""
            width={585}
            height={367}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -right-8 hidden w-[220px] -rotate-[8deg] select-none opacity-[0.06] sm:block"
          />

          <div className="relative z-10 flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:gap-7 xl:gap-10">
            {/* Zone 1: Logo */}
            <div className="shrink-0 py-1.5">
              <img
                src="/brand/ebill/ebill-nepal-navbar.svg"
                alt="Ebill Nepal: E-Billing, POS and Accounting"
                width={2015}
                height={367}
                className="h-8 w-auto max-w-full lg:h-10"
              />
            </div>

            {/* Thin vertical divider (desktop only) */}
            <div
              aria-hidden="true"
              className="hidden w-px self-stretch bg-[var(--eb-border)] lg:block"
            />

            {/* Zone 2: Content */}
            <div className="min-w-0 flex-1">
              <p className="ebill-banner-eyebrow">A Navya EdTech product</p>

              <h2 id="ebill-banner-title" className="ebill-banner-title mt-1">
                Billing software for Nepali businesses, <em>all in one place.</em>
              </h2>

              <p className="ebill-banner-desc mt-1.5">
                Ebill Nepal brings CBMS-synced e-billing, an offline-ready POS and
                double-entry accounting together in one account, for shops,
                restaurants, pharmacies and wholesalers.
              </p>

              <ul
                role="list"
                className="mt-3.5 flex flex-wrap items-center gap-2"
              >
                {CHIPS.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="ebill-banner-chip inline-flex items-center gap-1.5 font-medium"
                  >
                    <Icon
                      size={14}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="shrink-0 text-[var(--eb-accent)]"
                    />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Zone 3: Buttons */}
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
              <a
                href={ebillUrl("/trial")}
                target="_blank"
                rel="noopener"
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-[var(--eb-primary)] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--eb-primary-hover)] sm:w-auto xl:px-5 xl:py-3 xl:text-[15px]"
              >
                <span>Start 30-day free trial</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>

              <a
                href={ebillUrl("/")}
                target="_blank"
                rel="noopener"
                className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-[10px] border border-[var(--eb-border-strong)] bg-transparent px-4 py-2.5 text-sm font-semibold text-[var(--eb-primary)] transition-colors duration-150 hover:bg-[var(--eb-primary-soft)] sm:w-auto xl:px-5 xl:py-3 xl:text-[15px]"
              >
                Visit ebill.navyaedtech.com
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
