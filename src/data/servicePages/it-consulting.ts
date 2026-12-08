import { Compass } from "lucide-react";
import type { ServicePage } from "@/types";

export const itConsultingServicePage: ServicePage = {
  slug: "it-consulting",
  category: "service",
  icon: Compass,
  title: "IT consulting",
  highlight: "A technology plan tied to business outcomes",

  heroSubtitle:
    "Most IT spending decisions get made by whoever's loudest in the room, not by what actually moves the business. We bring an outside, technically fluent view that ties every technology decision back to a measurable business outcome.",

  heroImage: "/vector/it-consulting.avif",

  seoDescription:
    "IT consulting that ties every technology decision to a measurable business outcome, audits, roadmaps, and independent vendor evaluation.",

  seoKeywords: [
    "IT consulting services",
    "technology strategy consulting Nepal",
    "IT audit and assessment",
    "digital transformation strategy",
    "technology risk management",
    "IT roadmap planning",
    "vendor and software evaluation",
  ],

  overview: {
    whatIsIt:
      "Strategic technology guidance (audits, roadmaps, and vendor evaluation) that aligns your IT investment with actual business priorities. Navya EdTech provides it for businesses across Nepal.",
    whoNeedsIt:
      "Leadership teams making significant technology decisions without an in-house CTO, or businesses whose IT spend has grown without a coherent strategy behind it.",
    businessValue:
      "Replaces reactive, vendor-driven technology decisions with a deliberate plan tied directly to cost reduction, risk management, or growth targets.",
    benefits: [
      "A clear technology roadmap tied to specific business goals",
      "Independent evaluation of vendors and tools, free of sales pressure",
      "Risk and compliance gaps identified before they become incidents",
      "Technology spend that's justified against measurable outcomes",
    ],
  },

  businessProblem: {
    title: "Why are technology decisions without a strategy quietly expensive?",
    highlight: "",
    intro:
      "Most businesses accumulate technology decisions one urgent request at a time, without ever stepping back to see whether the whole picture serves the business.",
    painPoints: [
      {
        title: "Software gets bought reactively, one fire at a time",
        description:
          "Each tool gets purchased to solve today's emergency, with nobody checking whether it overlaps with something you already own or fits the bigger picture.",
      },
      {
        title: "Nobody's evaluating vendors without a stake in the sale",
        description:
          "Vendor demos are persuasive by design. Without an independent technical evaluation, decisions get made on a sales pitch instead of a fair comparison.",
      },
      {
        title: "Technology risk is invisible until it's an incident",
        description:
          "Outdated systems, unpatched software, and compliance gaps sit unaddressed because no one owns the job of surfacing them before they become costly.",
      },
      {
        title: "IT spend keeps climbing with no clear return",
        description:
          "Budgets grow year over year without a documented case for what each dollar is actually buying the business in outcomes.",
      },
      {
        title: "There's no plan for the next two years, only the next quarter",
        description:
          "Without a roadmap, every technology decision is made in isolation, leading to a patchwork of tools that don't scale together.",
      },
    ],
  },

  implementation: {
    title: "What happens during the engagement",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what you're handed at the end.",
    deliverables: [
      "A documented audit of your current technology stack, spend, and risk posture",
      "A prioritized list of gaps and risks, ranked by business impact",
      "A phased technology roadmap tied to specific, measurable outcomes",
      "Independent vendor and tool comparisons, scored against your actual requirements",
      "A presentation-ready summary for leadership and stakeholders",
      "Ongoing advisory support available through implementation",
    ],
  },

  timeline: [
    {
      phase: "Audit",
      duration: "1–2 weeks",
      description: "Current-state technology, spend, and risk assessment.",
    },
    {
      phase: "Analysis",
      duration: "1 week",
      description: "Gap identification and prioritization against business goals.",
    },
    {
      phase: "Roadmap",
      duration: "1 week",
      description: "A phased plan with clear ownership, timelines, and business cases.",
    },
    {
      phase: "Ongoing advisory",
      duration: "As needed",
      description: "Continued support through vendor evaluation and implementation.",
    },
  ],

  faqs: [
    {
      question: "We don't have an in-house CTO. Is this a substitute for one?",
      answer:
        "For many businesses, yes, on a project or fractional basis. We provide the strategic technology judgment a CTO would, without the full-time executive cost, and can hand off cleanly if you later hire one.",
    },
    {
      question: "Will you push us toward your own development services?",
      answer:
        "Recommendations are based on what's actually right for your business. If that means work outside our own capabilities, we'll say so, and the evaluation stays independent regardless of who ends up doing the build.",
    },
    {
      question: "How long does a typical engagement take?",
      answer:
        "An initial audit and roadmap typically takes 3–4 weeks. Ongoing advisory support is scoped separately based on how actively you want us involved through implementation.",
    },
    {
      question: "Can you evaluate a specific vendor or tool we're already considering?",
      answer:
        "Yes. A focused vendor evaluation is available as a standalone engagement if you don't need a full audit, scored against your actual requirements rather than the vendor's pitch.",
    },
    {
      question: "Do you help implement the roadmap, or just write it?",
      answer:
        "Both. Many clients have us both build the recommended systems and continue as an advisor through the rest of the roadmap, but the roadmap itself is designed to be actionable by any team.",
    },
  ],

  cta: {
    title: "Ready for a technology plan tied to actual business outcomes?",
    subtitle:
      "Tell us where your technology spend feels reactive. We'll show you exactly what a documented roadmap changes.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["custom-software-development", "dedicated-developers", "cloud-services"],
  relatedSolutions: ["digital-transformation"],
  relatedIndustries: ["manufacturing", "hospitals", "colleges", "ngos"],
};
