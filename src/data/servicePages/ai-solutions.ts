import { Brain } from "lucide-react";
import type { ServicePage } from "@/types";

export const aiSolutionsServicePage: ServicePage = {
  slug: "ai-solutions",
  category: "service",
  icon: Brain,
  title: "AI solutions",
  highlight: "Automation with a measurable return",

  heroSubtitle:
    "Most AI conversations stay theoretical. Ours start with a specific, expensive manual task in your business and end with a working system that removes it, chatbots, document automation, and predictive models built for a return you can measure.",

  heroImage: "/vector/ai-solutions.avif",

  seoDescription:
    "AI solutions for business: chatbots, document automation, and predictive analytics that remove repetitive work and deliver measurable ROI.",

  seoKeywords: [
    "AI solutions for business",
    "AI automation Nepal",
    "generative AI integration",
    "AI chatbot development",
    "document processing automation",
    "predictive analytics for business",
    "machine learning implementation",
  ],

  overview: {
    whatIsIt:
      "Applied AI (chatbots, document parsers, and predictive models) built to remove a specific, costly manual task, not a generic AI feature bolted onto your product. Navya EdTech builds it for businesses across Nepal.",
    whoNeedsIt:
      "Operations, support, and logistics teams currently absorbing repetitive manual work that a well-scoped model can take over.",
    businessValue:
      "Converts hours of manual data entry, response drafting, or pattern-spotting into an automated process running continuously in the background.",
    benefits: [
      "Manual data entry cut by a measurable margin, not a vague promise",
      "An assistant that answers routine customer questions at any hour, without adding headcount",
      "Predictive signals built into your existing dashboards and workflows",
      "Automation scoped to your actual process, not a generic AI demo",
    ],
  },

  businessProblem: {
    title: "Why is manual, repetitive work quietly capping your growth?",
    highlight: "",
    intro:
      "Most businesses don't lack ambition for AI. They lack a scoped, practical starting point. Meanwhile, the same repetitive tasks keep consuming hours that should scale with revenue, not headcount.",
    painPoints: [
      {
        title: "Staff spend hours on data entry that follows a clear pattern",
        description:
          "Invoices, forms, and documents are re-typed by hand into a system, even though the pattern of the data rarely changes, a textbook case for automation nobody's built yet.",
      },
      {
        title: "Customer support answers the same questions on repeat",
        description:
          "A large share of support tickets are the same handful of questions, answered manually every time instead of being resolved instantly by a trained assistant.",
      },
      {
        title: "Decisions rely on gut feel instead of available data",
        description:
          "The data to predict demand, churn, or delays already exists in your systems. It's just never been modeled into a forecast anyone actually uses.",
      },
      {
        title: "\"AI\" conversations stall at the demo stage",
        description:
          "Generic chatbot trials or off-the-shelf AI tools get evaluated, get excited about, and then quietly die because nobody scoped them against a real, measurable task.",
      },
      {
        title: "Scaling means hiring, not just software",
        description:
          "Every unit of growth adds headcount for the same repetitive review and response work, instead of the software absorbing the increase.",
      },
    ],
  },

  implementation: {
    title: "What happens during the build",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what you're handed at the end.",
    deliverables: [
      "A scoped brief defining exactly which task is being automated and how success is measured",
      "A working prototype tested against real samples of your own data before full build-out",
      "Integration into your existing tools (CRM, helpdesk, ERP) rather than a standalone dashboard",
      "Guardrails and human hand-off rules for cases the model shouldn't handle alone",
      "Accuracy and performance monitoring in place from day one",
      "Documentation covering how the model works and how to retrain or adjust it",
    ],
  },

  timeline: [
    {
      phase: "Scoping and feasibility",
      duration: "1 week",
      description: "Task selection, data assessment, and a defined success metric.",
    },
    {
      phase: "Prototype",
      duration: "1–2 weeks",
      description: "A working proof of concept tested against your real data.",
    },
    {
      phase: "Build and integration",
      duration: "2–6 weeks",
      description: "Full development and wiring into your existing tools and workflows.",
    },
    {
      phase: "Launch and monitoring",
      duration: "Ongoing",
      description: "Go-live with accuracy tracking and scheduled model review.",
    },
  ],

  faqs: [
    {
      question: "How do we know if a task is a good fit for AI automation?",
      answer:
        "It's repetitive, follows a pattern, and currently costs staff hours. If it requires deep judgment on every single case, it's usually a poor first candidate. We'll tell you honestly during scoping.",
    },
    {
      question: "Do you build custom models or use existing AI APIs?",
      answer:
        "Both, depending on the task. Many business problems are solved well and cheaply with an existing LLM API; others genuinely need a custom-trained model. We choose based on your data and budget, not by default.",
    },
    {
      question: "What about accuracy and mistakes the AI makes?",
      answer:
        "We build in guardrails and human hand-off rules for cases outside the model's confidence range, and monitor accuracy after launch to catch drift before it becomes a problem.",
    },
    {
      question: "Will this replace our staff?",
      answer:
        "It's designed to remove the repetitive load, not the judgment. In most engagements, staff are freed to handle higher-value work the automation correctly routes to them.",
    },
    {
      question: "How is our data handled and kept private?",
      answer:
        "We scope data privacy controls into the architecture from the start, including which data touches third-party APIs and which stays inside your own infrastructure.",
    },
  ],

  cta: {
    title: "Ready to automate the task that's costing you the most?",
    subtitle:
      "Tell us about the repetitive work eating your team's hours. We'll show you exactly what's feasible to automate, and what isn't.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["custom-software-development", "cloud-services"],
  relatedSolutions: ["business-intelligence-analytics", "digital-transformation"],
  relatedIndustries: ["manufacturing", "hospitals", "retail"],
};
