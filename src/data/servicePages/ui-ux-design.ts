import { Palette } from "lucide-react";
import type { ServicePage } from "@/types";

export const uiUxDesignServicePage: ServicePage = {
  slug: "ui-ux-design",
  category: "service",
  icon: Palette,
  title: "UI/UX design",
  highlight: "Interfaces built to convert",

  heroSubtitle:
    "A confusing interface doesn't just look dated. It actively loses you customers, one silent drop-off at a time. We design research-driven interfaces that make the right action the obvious one.",

  heroImage: "/vector/uiux.avif",

  seoDescription:
    "Research-driven UI/UX design, user research, wireframes, prototypes, and a scalable design system built to lift conversion and usability.",

  seoKeywords: [
    "UI UX design services",
    "product design Nepal",
    "user experience design",
    "design system development",
    "conversion-focused UI design",
    "wireframing and prototyping",
    "usability testing",
  ],

  overview: {
    whatIsIt:
      "Research-driven interface design (user research, wireframing, prototyping, and a scalable design system) built for usability and measurable conversion. Navya EdTech provides it for businesses across Nepal.",
    whoNeedsIt:
      "Product teams and founders whose users struggle to complete key actions, or whose interface no longer matches the ambition of the business behind it.",
    businessValue:
      "Turns confusion and hesitation at key decision points into clear, confident action, lifting activation, retention, and the lifetime value of every user.",
    benefits: [
      "Fewer support tickets caused by confusing navigation or flows",
      "Higher activation and feature adoption from clearer onboarding",
      "A reusable design system that speeds up every future release",
      "A visual identity that signals the quality behind the product",
    ],
  },

  businessProblem: {
    title: "Why is a confusing interface quietly losing you users?",
    highlight: "",
    intro:
      "Most teams don't discover a design problem until it shows up as a support ticket, a churn number, or a demo that falls flat, by which point it's already cost real revenue.",
    painPoints: [
      {
        title: "New users get lost before they see the value",
        description:
          "Onboarding flows built without user testing leave first-time users confused about what to do next, and most simply leave instead of asking for help.",
      },
      {
        title: "Support fields questions the interface should answer",
        description:
          "Unclear labeling, hidden actions, and inconsistent patterns generate the same repeat questions to your support team, cost that a clearer design would remove.",
      },
      {
        title: "Every new screen looks and behaves differently",
        description:
          "Without a design system, each new feature is designed from scratch, creating an inconsistent product that feels stitched together rather than built with intent.",
      },
      {
        title: "Accessibility gaps quietly exclude real users",
        description:
          "Low-contrast text, missing labels, and keyboard-inaccessible flows shut out a portion of your audience, and increasingly, invite compliance risk too.",
      },
      {
        title: "The interface undersells the product behind it",
        description:
          "A dated or generic-looking UI signals lower quality than the engineering underneath actually delivers, undermining trust before a user experiences the real value.",
      },
      {
        title: "Design decisions are made on opinion, not evidence",
        description:
          "Without user research or testing, product and design decisions default to whoever's opinion is loudest in the room, a costly way to guess.",
      },
    ],
  },

  implementation: {
    title: "What happens during the design process",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what you're handed at the end.",
    deliverables: [
      "User research findings summarized in plain language, not just raw data",
      "Wireframes and information architecture reviewed with you before visual design starts",
      "A documented, reusable design system, components, spacing, typography, color",
      "Clickable prototypes validated through usability testing with real users",
      "Developer-ready specs and assets for precise implementation",
      "A short handoff walkthrough so your team understands the reasoning behind key decisions",
    ],
  },

  timeline: [
    {
      phase: "Research and discovery",
      duration: "1 week",
      description: "User interviews, competitive review, and problem definition.",
    },
    {
      phase: "Wireframing",
      duration: "1 week",
      description: "Structure and flow mapped and reviewed before visual design.",
    },
    {
      phase: "Visual design",
      duration: "2–3 weeks",
      description: "Full visual design and design system, built and refined with your feedback.",
    },
    {
      phase: "Testing and handoff",
      duration: "1 week",
      description: "Usability testing, refinement, and developer-ready handoff.",
    },
  ],

  faqs: [
    {
      question: "Do we need user research, or can you design straight from our requirements?",
      answer:
        "We can work from requirements alone, but research is what catches assumptions before they're built. Even a few user interviews often surface problems a requirements doc never would.",
    },
    {
      question: "Will you design our product, or also build it?",
      answer:
        "We do both, and design specifically for what our own development team can implement well, but the deliverables are also handoff-ready for any other engineering team.",
    },
    {
      question: "What's a design system, and do we actually need one?",
      answer:
        "It's a documented set of reusable components, styles, and rules. If you're building more than a handful of screens or plan to keep shipping features, it saves significant design and development time down the line.",
    },
    {
      question: "How do you test usability without a large user base yet?",
      answer:
        "Even five to eight test sessions with representative users typically surface the majority of usability problems. We scope testing to what's realistic at your stage.",
    },
    {
      question: "Can you redesign an existing product without breaking what already works?",
      answer:
        "Yes. We audit what's already converting or well-used before changing anything, so a redesign improves the weak points without discarding what's already working.",
    },
  ],

  cta: {
    title: "Ready to stop losing users to a confusing interface?",
    subtitle:
      "Tell us where users get stuck. We'll show you exactly what a research-driven redesign would fix.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["websites", "mobile-app-development"],
  relatedSolutions: ["digital-transformation"],
  relatedIndustries: ["hotels", "retail", "real-estate"],
};
