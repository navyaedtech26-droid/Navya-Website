import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import AboutHero from "@/components/about/AboutHero";
import SplitSection, { dividedList } from "@/components/common/SplitSection";
import CTASection from "@/components/common/CTASection";
import { commitments } from "@/data/commitments";
import { breadcrumbSchema } from "@/lib/structuredData";

// Navya started in 2026. This page states no history, client counts or other
// track-record claims; mission, vision and objectives are the owner's own
// statement of intent and are kept word for word.
const PRINCIPLES = [
  {
    label: "Mission",
    text: "To design and deliver reliable, innovative, and scalable technology solutions that help businesses and institutions operate more efficiently, and to provide practical, industry-relevant tech education that bridges academic learning and real-world professional skills.",
  },
  {
    label: "Vision",
    text: "To be one of Nepal's leading and most trusted providers of innovative technology solutions that accelerate digital transformation, and a recognized center for practical tech education that produces industry-ready professionals for Nepal's growing digital economy.",
  },
  {
    label: "Objectives",
    text: "To empower businesses through innovative digital solutions, including web applications, mobile applications, business systems, and digital marketing services. We aim to improve business efficiency, promote digital transformation, and provide practical IT education that develops skilled professionals. Through quality, innovation, and long-term partnerships, we strive to become a trusted technology partner in Nepal and beyond.",
  },
];

export default function About() {
  return (
    <PageTransition>
      <Seo
        title="About Navya EdTech | Software Team in Lalitpur, Nepal"
        description="Navya EdTech is a new software agency in Gwarko, Lalitpur, started in 2026. We build websites, apps and business systems, sign NDAs, and reply within 24 hours."
        keywords={[
          "about Navya EdTech",
          "software company Lalitpur",
          "web development company Nepal",
          "business systems Nepal",
        ]}
        path="/about"
        pageType="AboutPage"
        jsonLd={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <AboutHero />

      <SplitSection id="why-we-started" title="Why we started" tone="mist">
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-faint">
          <p>
            Most growing businesses run on a mix of spreadsheets, phone calls and off-the-shelf tools that almost fit. The
            software that would fix that, a proper website, an ERP or a billing system built around how they work, often
            feels out of reach.
          </p>
          <p>
            We want to change that: plan carefully, build in steps you can see, and keep supporting what we build after it
            goes live. We are new, so we would rather show you how we work than tell you how many projects we have done.
          </p>
        </div>
      </SplitSection>

      <SplitSection title="What guides us">
        <dl className={dividedList}>
          {PRINCIPLES.map((p) => (
            <div key={p.label} className="py-6">
              <dt className="font-display text-lg font-medium text-heading">{p.label}</dt>
              <dd className="mt-2 text-base leading-relaxed text-faint">{p.text}</dd>
            </div>
          ))}
        </dl>
      </SplitSection>

      <SplitSection
        title="What working with us looks like"
        intro="Instead of big numbers, here is what we commit to on every project"
        tone="mist"
      >
        <ul className={dividedList}>
          {commitments.map((item) => (
            <li key={item.title} className="py-6">
              <h3 className="font-display text-lg font-medium text-heading">{item.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-faint">{item.text}</p>
            </li>
          ))}
        </ul>
      </SplitSection>

      <CTASection
        title="Tell us what you want to build"
        subtitle="We reply within 24 hours, and the first call comes with no obligation"
        primaryButtonLabel="Book free consultation"
      />
    </PageTransition>
  );
}
