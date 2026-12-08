import { Code2 } from "lucide-react";
import type { ServicePage } from "@/types";

export const customSoftwareDevelopmentServicePage: ServicePage = {
  slug: "custom-software-development",
  category: "service",
  icon: Code2,
  title: "Custom software development",
  highlight: "Built around your workflow",

  heroSubtitle:
    "Off-the-shelf software makes you adapt your business to its limits. We build the reverse, software shaped exactly around how your team actually works, so the tool disappears and the work just moves faster.",

  heroImage: "/vector/custom-software-development.avif",

  seoDescription:
    "Custom software built around your actual workflow, replacing generic tools and manual workarounds with one system your team owns outright.",

  seoKeywords: [
    "custom software development",
    "enterprise software development Nepal",
    "bespoke business software",
    "workflow automation software",
    "custom ERP and CRM development",
    "API integration services",
  ],

  overview: {
    whatIsIt:
      "Software engineered from your actual processes and constraints, not configured from a template that assumes a generic business. Navya EdTech builds it for businesses across Nepal.",
    whoNeedsIt:
      "Businesses whose growth is capped by manual workarounds, spreadsheet chains, or off-the-shelf tools that almost fit but never quite do.",
    businessValue:
      "Turns the workflow your team already runs into a system that runs it faster, with fewer errors, and without a recurring per-seat license bill.",
    benefits: [
      "Software shaped to your process, not the other way around",
      "One owned system instead of five stitched-together tools",
      "No per-seat license costs that scale against you as you grow",
      "A durable asset that adds to your company's valuation",
    ],
  },

  businessProblem: {
    title: "Why is generic software quietly taxing your operations?",
    highlight: "",
    intro:
      "Most businesses don't notice the cost of an ill-fitting tool. It shows up as small workarounds, repeated across every team, every day, for years.",
    painPoints: [
      {
        title: "Your team builds workarounds for gaps in the tool",
        description:
          "A spreadsheet bridges what the software can't do, a shared doc tracks what the CRM doesn't capture, and each patch becomes one more thing that can break silently.",
      },
      {
        title: "You're paying per seat for features you don't use",
        description:
          "Generic platforms bundle dozens of modules built for a different business than yours, and the license cost climbs with headcount regardless of what you actually touch.",
      },
      {
        title: "Data lives in five places that don't talk to each other",
        description:
          "Orders in one system, inventory in another, customer records in a third, so a simple question means manually reconciling three exports before anyone gets an answer.",
      },
      {
        title: "Every process change means a support ticket",
        description:
          "A vendor's roadmap decides what your software can do next, not your business, so an urgent operational change waits in a queue you don't control.",
      },
      {
        title: "The tool doesn't scale the way your business does",
        description:
          "What worked at ten staff starts to buckle at fifty. Approval chains, reporting, and permissions were never designed for your current scale.",
      },
      {
        title: "You own nothing at the end of it",
        description:
          "Years of subscription payments leave you with no asset. Cancel the plan and the operational muscle memory it encoded disappears with it.",
      },
    ],
  },

  implementation: {
    title: "What happens during the build",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what you walk away owning.",
    deliverables: [
      "A documented process map before any code is written, so scope is agreed, not assumed",
      "A working staging environment you can test against at every milestone",
      "Source code and infrastructure you own outright, with no vendor lock-in",
      "Role-based access control scoped to how your team is actually structured",
      "API documentation for every integration point, for your team or ours to extend later",
      "A handover package, documentation, admin training, and a support plan for what comes next",
    ],
  },

  timeline: [
    {
      phase: "Discovery and architecture",
      duration: "1–2 weeks",
      description: "Process audit, data modeling, and a scoped technical plan.",
    },
    {
      phase: "Core build",
      duration: "4–10 weeks",
      description: "The primary system, built and reviewed in shippable increments.",
    },
    {
      phase: "Integration and migration",
      duration: "1–3 weeks",
      description: "Connecting existing tools and moving historical data in safely.",
    },
    {
      phase: "UAT and launch",
      duration: "1–2 weeks",
      description: "Structured testing against real scenarios, staff training, and go-live.",
    },
  ],

  faqs: [
    {
      question: "How is this different from just configuring an off-the-shelf platform?",
      answer:
        "Configuration bends your process to fit the platform's existing structure. Custom development starts from your process and builds the software to match it exactly, no compromises baked in from day one.",
    },
    {
      question: "What if our requirements aren't fully defined yet?",
      answer:
        "That's normal, and what the process audit is for. Most engagements start from a rough pain point. We turn it into a scoped, documented plan before development begins.",
    },
    {
      question: "Do we own the code and infrastructure after launch?",
      answer:
        "Yes, entirely. There's no licensing arrangement or vendor lock-in. The system and its source code are yours outright.",
    },
    {
      question: "Can you integrate with the tools we already use?",
      answer:
        "In most cases, yes. We connect to existing accounting software, payment gateways, and databases through their APIs so the new system extends your stack rather than replacing it wholesale.",
    },
    {
      question: "What happens after launch if our process changes?",
      answer:
        "We scope ongoing support and enhancement work as your business evolves, since you own the system, any partner (including us) can extend it as needed.",
    },
  ],

  cta: {
    title: "Ready to stop adapting your business to someone else's software?",
    subtitle:
      "Tell us where the workarounds are. We'll show you exactly what a system built around your process would remove.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["dedicated-developers", "it-consulting", "cloud-services"],
  relatedSolutions: ["erp-systems", "crm-systems", "digital-transformation", "legacy-system-modernization"],
  relatedIndustries: ["manufacturing", "hospitals", "schools"],
};
