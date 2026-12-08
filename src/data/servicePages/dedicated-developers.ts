import { UserCog } from "lucide-react";
import type { ServicePage } from "@/types";

export const dedicatedDevelopersServicePage: ServicePage = {
  slug: "dedicated-developers",
  category: "service",
  icon: UserCog,
  title: "Dedicated developers",
  highlight: "Vetted developers, without the hiring cycle",

  heroSubtitle:
    "A single open engineering role can take months to fill and derail a roadmap while it stays empty. We place vetted developers who integrate with your team directly, so the timeline keeps moving while you hire, or instead of hiring at all.",

  heroImage: "/vectors1/about us.avif",

  seoDescription:
    "Vetted developers who integrate with your team fast, keeping your roadmap moving without a slow hiring cycle or recruiting overhead.",

  seoKeywords: [
    "dedicated developers for hire",
    "staff augmentation Nepal",
    "hire remote software engineers",
    "outsourced development team",
    "vetted remote developers",
    "flexible engineering engagement",
    "team augmentation services",
  ],

  overview: {
    whatIsIt:
      "Vetted developers who join your existing team and workflow directly, on a flexible engagement model scoped to your actual project needs. Navya EdTech provides them to businesses across Nepal.",
    whoNeedsIt:
      "Engineering leaders with an open roadmap and a slow hiring pipeline, or teams needing specific expertise for a defined period without a permanent hire.",
    businessValue:
      "Removes the multi-month hiring cycle as a bottleneck, letting your roadmap keep moving while a permanent hiring process runs in parallel, or instead of it.",
    benefits: [
      "Developers integrated within weeks, not months",
      "Flexible engagement models that scale up or down with the project",
      "No recruiting overhead, benefits administration, or onboarding delay",
      "Work inside your existing tools and agile process",
    ],
  },

  businessProblem: {
    title: "Why is a slow hiring cycle a direct cost to your roadmap?",
    highlight: "",
    intro:
      "Most engineering delays aren't caused by bad planning. They're caused by an open seat that takes months to fill, while the work it was meant to cover keeps waiting.",
    painPoints: [
      {
        title: "A single open role stalls the whole roadmap",
        description:
          "Critical features wait behind a hiring pipeline that can take three to six months, while competitors without that gap keep shipping.",
      },
      {
        title: "Recruiting overhead eats internal engineering time",
        description:
          "Screening resumes and running technical interviews pulls your senior engineers away from building, adding hidden cost to every hire.",
      },
      {
        title: "A specific project needs expertise you don't have in-house",
        description:
          "A migration, an integration, or a specialized build needs skills your current team doesn't have time to learn on the clock, but doesn't justify a permanent hire either.",
      },
      {
        title: "Scaling the team up or down doesn't match project reality",
        description:
          "Permanent headcount is hard to flex. A project that needs five engineers for three months and one after that leaves you overstaffed or understaffed either way.",
      },
      {
        title: "A bad hire is expensive and slow to correct",
        description:
          "An unvetted or poorly matched permanent hire costs months of onboarding and salary before the mismatch becomes clear, and even longer to unwind.",
      },
    ],
  },

  implementation: {
    title: "What happens during the engagement",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what to expect from day one.",
    deliverables: [
      "A clear scope of the skills and experience your project needs",
      "Pre-vetted candidate profiles for your review before any commitment",
      "A short trial integration period to confirm fit within your team",
      "Direct participation in your existing sprint cadence, tools, and communication channels",
      "Transparent time tracking and progress reporting throughout the engagement",
      "Flexible terms to scale the engagement or transition engineers as needs change",
    ],
  },

  timeline: [
    {
      phase: "Scoping and matching",
      duration: "3–7 days",
      description: "Requirement definition and candidate matching against your specific needs.",
    },
    {
      phase: "Trial integration",
      duration: "1–2 weeks",
      description: "The engineer joins your workflow with a defined check-in to confirm fit.",
    },
    {
      phase: "Embedded delivery",
      duration: "Ongoing",
      description: "Full integration into your team's sprints, tools, and delivery cadence.",
    },
    {
      phase: "Scale or transition",
      duration: "As needed",
      description: "Engagement adjusts in size or personnel as your project evolves.",
    },
  ],

  faqs: [
    {
      question: "How is this different from a typical outsourcing agency?",
      answer:
        "Engineers integrate directly into your existing team, tools, and sprint process rather than working as a separate, opaque unit. You get the visibility of an in-house hire with the flexibility of an engagement.",
    },
    {
      question: "How quickly can an engineer actually start?",
      answer:
        "Typically within one to two weeks of scoping, depending on the specific skill set required, far faster than a traditional hiring cycle.",
    },
    {
      question: "What if the engineer isn't the right fit for our team?",
      answer:
        "The trial integration period exists specifically for this. If fit isn't right, we adjust or replace the engineer quickly, without the cost of unwinding a permanent hire.",
    },
    {
      question: "Can we scale the engagement up or down as our project changes?",
      answer:
        "Yes. Engagements are built to flex with real project demand, whether that means adding engineers for a critical sprint or scaling down once a milestone ships.",
    },
    {
      question: "Do we get full visibility into what the engineer is working on?",
      answer:
        "Yes. Engineers work inside your existing project management and communication tools, so progress is as visible as it would be for any in-house team member.",
    },
  ],

  cta: {
    title: "Ready to stop letting an open role stall your roadmap?",
    subtitle:
      "Tell us what skills and capacity you need. We'll show you how fast a vetted engineer can actually be integrated.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["custom-software-development", "it-consulting"],
  relatedSolutions: ["digital-transformation"],
  relatedIndustries: ["manufacturing", "colleges"],
};
