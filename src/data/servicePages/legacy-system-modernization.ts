import { History } from "lucide-react";
import type { ServicePage } from "@/types";

export const legacySystemModernizationServicePage: ServicePage = {
  slug: "legacy-system-modernization",
  category: "solution",
  icon: History,
  title: "Legacy system modernization",
  highlight: "Replace what's holding you back, not what works",

  heroSubtitle:
    "Your core systems still run the business, but they run on outdated technology nobody wants to touch: unsupported frameworks, disappearing vendor support, and one senior person who understands how it all fits together. We modernize legacy systems in place, without a risky rip-and-replace.",

  heroImage: "/vector/digital-transformation.avif",

  seoDescription:
    "Modernize ageing business software in stages: assess, rebuild or integrate, migrate your data and cut over against a milestone timeline.",

  seoKeywords: [
    "legacy system modernization",
    "legacy system modernization Nepal",
    "legacy software replacement",
    "legacy application modernization services",
    "technical debt reduction",
    "outdated software migration",
    "legacy to cloud migration",
  ],

  overview: {
    whatIsIt:
      "A structured modernization of the specific legacy systems your business still depends on, replacing outdated, unsupported, or fragile technology with a secure, maintainable platform. Navya EdTech delivers it for businesses across Nepal.",
    whoNeedsIt:
      "Businesses running critical operations on software that's years past vendor support, hard to secure, and understood by only one or two long-tenured staff.",
    businessValue:
      "Removes the compounding risk of unsupported technology (security exposure, vendor abandonment, key-person dependency) while preserving the business logic that already works.",
    benefits: [
      "A modern, secure platform replacing unsupported legacy technology",
      "Existing business logic and data preserved, not thrown out and rebuilt blind",
      "A phased migration path with no risky all-at-once cutover",
      "Reduced dependency on the one or two people who understand the old system",
    ],
  },

  businessProblem: {
    title: "Why is legacy software a growing liability, not a stable asset?",
    highlight: "",
    intro:
      "Legacy systems don't announce their risk. They keep running until a security incident, a vendor shutdown, or a key employee's departure forces the issue at the worst possible time.",
    painPoints: [
      {
        title: "The vendor stopped supporting it years ago",
        description:
          "No security patches, no bug fixes, no roadmap. The system keeps running on borrowed time, and every year that passes increases the exposure.",
      },
      {
        title: "Only one or two people actually understand it",
        description:
          "Critical logic lives in undocumented code and institutional memory, so a single departure risks breaking processes nobody else knows how to fix.",
      },
      {
        title: "It can't integrate with anything modern",
        description:
          "No APIs, no webhooks, just manual exports and re-entry. Every new tool your business wants to adopt gets blocked by a system that can't talk to it.",
      },
      {
        title: "Every workaround adds more risk",
        description:
          "Years of patches on top of patches have made the system more fragile with each change, until nobody is confident touching it without breaking something else.",
      },
      {
        title: "Hiring developers who'll maintain it is getting harder",
        description:
          "Fewer engineers know the old stack, and fewer still want to work in it, so support gets slower and more expensive every year you wait.",
      },
      {
        title: "The cost of doing nothing keeps climbing",
        description:
          "Security exposure, compliance risk, and the competitive gap against modern systems all compound quietly, until modernizing becomes urgent instead of planned.",
      },
    ],
  },

  implementation: {
    title: "What happens during the modernization",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what a phased legacy modernization actually looks like.",
    deliverables: [
      "A documented map of the legacy system's logic, data, and dependencies before any change is proposed",
      "A risk-prioritized modernization roadmap, highest exposure addressed first",
      "A parallel-run period where the old and new systems are validated side by side",
      "Migrated historical data with validation at every stage",
      "Full documentation, so the system is no longer understood by only one person",
      "A modern, supported platform your team owns and can extend going forward",
    ],
  },

  timeline: [
    {
      phase: "Audit and risk assessment",
      duration: "1–2 weeks",
      description: "Full legacy system audit and a risk-prioritized modernization plan.",
    },
    {
      phase: "Phase one modernization",
      duration: "4–8 weeks",
      description: "The highest-risk component rebuilt and validated first.",
    },
    {
      phase: "Parallel run and validation",
      duration: "2–4 weeks",
      description: "Old and new systems run side by side until behavior is fully confirmed.",
    },
    {
      phase: "Cutover and subsequent phases",
      duration: "Ongoing",
      description: "Legacy components retired on the agreed roadmap, phase by phase.",
    },
  ],

  faqs: [
    {
      question: "Do we have to replace the whole system at once?",
      answer:
        "No. We modernize in phases, starting with the highest-risk components, and run old and new side by side until each phase is validated before the next begins.",
    },
    {
      question: "Will our existing data and business logic be preserved?",
      answer:
        "Yes. The audit phase maps your system's actual logic and data before anything is rebuilt, so the transition carries over what already works instead of starting blind.",
    },
    {
      question: "What if the legacy system has no documentation at all?",
      answer:
        "That's the common starting point, not a blocker. The audit phase reverse-engineers and documents the system's real behavior before any modernization work begins.",
    },
    {
      question: "How do you avoid downtime during the migration?",
      answer:
        "New components run in parallel with the legacy system and are validated against real usage before cutover, so nothing goes live until it's proven.",
    },
    {
      question: "What happens to the legacy system after modernization?",
      answer:
        "It's decommissioned only after its replacement has been fully proven in production, not before, so there's never a point where critical operations are unsupported.",
    },
  ],

  cta: {
    title: "Ready to stop running critical operations on borrowed time?",
    subtitle:
      "Tell us which legacy system worries you most. We'll show you exactly what a phased modernization would prioritize first.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["custom-software-development", "it-consulting", "cloud-services"],
  relatedSolutions: ["digital-transformation", "erp-systems"],
  relatedIndustries: ["manufacturing", "hospitals", "retail"],
};
