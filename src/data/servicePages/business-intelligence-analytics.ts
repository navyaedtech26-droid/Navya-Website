import { BarChart3 } from "lucide-react";
import type { ServicePage } from "@/types";

export const businessIntelligenceAnalyticsServicePage: ServicePage = {
  slug: "business-intelligence-analytics",
  category: "solution",
  icon: BarChart3,
  title: "Business intelligence and analytics",
  highlight: "Decisions backed by evidence",

  heroSubtitle:
    "Every leadership meeting where someone asks 'do we actually have the numbers on that?' is a sign the data exists somewhere, just not anywhere useful. We build the dashboards that turn scattered data into decisions made with evidence, not instinct.",

  heroImage: "/vectors1/bi-clean.avif",

  seoDescription:
    "Custom BI dashboards and analytics that turn scattered data into one real-time source of truth, so decisions run on evidence, not guesswork.",

  seoKeywords: [
    "business intelligence services",
    "custom BI dashboard development Nepal",
    "data visualization solutions",
    "KPI tracking software",
    "data warehousing services",
    "predictive analytics for business",
    "reporting and analytics automation",
  ],

  overview: {
    whatIsIt:
      "Custom BI dashboards and a unified data layer that turn scattered operational data into real-time, decision-ready visibility. Navya EdTech builds them for businesses across Nepal.",
    whoNeedsIt:
      "Leadership teams making decisions on delayed or incomplete data pulled manually from multiple disconnected systems.",
    businessValue:
      "Replaces manual, delayed reporting with live dashboards that let leadership see and act on what's actually happening in the business now.",
    benefits: [
      "Real-time dashboards for the metrics that actually drive decisions",
      "One unified data source instead of five conflicting exports",
      "Predictive insights that flag problems before they show up in results",
      "Reporting your team can trust without re-verifying it manually",
    ],
  },

  businessProblem: {
    title: "Why is scattered data quietly slowing every decision?",
    highlight: "",
    intro:
      "Most businesses have plenty of data. It's just locked in disconnected systems, exported manually, and stitched together under deadline pressure before anyone can act on it.",
    painPoints: [
      {
        title: "Reporting means manually pulling exports from five systems",
        description:
          "Building even a simple monthly report requires exporting spreadsheets from separate tools and reconciling them by hand, delaying decisions by days.",
      },
      {
        title: "Different teams report different numbers for the same metric",
        description:
          "Without a single source of truth, sales, finance, and operations each calculate the same KPI slightly differently, leading to disputes about whose number is right.",
      },
      {
        title: "By the time a report is ready, the data is already stale",
        description:
          "Manual reporting cycles mean decisions get made on numbers that are days or weeks old, missing the window where the insight was actually actionable.",
      },
      {
        title: "Nobody sees a problem coming until it's in the results",
        description:
          "Without predictive or trend analysis, issues like slowing sales or rising churn only become visible after they've already impacted the bottom line.",
      },
      {
        title: "Dashboards exist but nobody trusts them",
        description:
          "Ad hoc dashboards built without a proper data foundation often show inconsistent numbers, so leadership reverts to manually verifying everything anyway.",
      },
      {
        title: "Valuable data sits unanalyzed because nobody has time",
        description:
          "Operational systems capture rich data that never gets turned into insight, simply because no one owns the job of building the analysis.",
      },
    ],
  },

  implementation: {
    title: "What happens during the build",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what you're handed at the end.",
    deliverables: [
      "A documented audit of data sources and defined KPIs before dashboard design begins",
      "A consolidated data warehouse pulling from every relevant system",
      "Real-time dashboards built around actual decision-making needs",
      "Validation against numbers your team already trusts, before rollout",
      "Predictive or trend analysis where the data supports it",
      "Documentation and training so your team can extend the dashboards independently",
    ],
  },

  timeline: [
    {
      phase: "Audit and KPI definition",
      duration: "1 week",
      description: "Data source mapping and defining what leadership actually needs to see.",
    },
    {
      phase: "Data architecture",
      duration: "1–2 weeks",
      description: "Data warehouse and pipeline design consolidating every source.",
    },
    {
      phase: "Dashboard build",
      duration: "2–4 weeks",
      description: "Visualization development and validation against trusted numbers.",
    },
    {
      phase: "Rollout and refinement",
      duration: "Ongoing",
      description: "Team rollout and iterative refinement based on real usage.",
    },
  ],

  faqs: [
    {
      question: "We already have some dashboards. Do we need to start over?",
      answer:
        "Not necessarily. We audit what's already working and typically rebuild the underlying data layer where it's unreliable, while reusing dashboard designs your team already trusts.",
    },
    {
      question: "How do you make sure the new dashboards are actually accurate?",
      answer:
        "We validate every dashboard against numbers your team already trusts before rollout, so discrepancies are caught and resolved before leadership starts relying on the new system.",
    },
    {
      question: "Can this include predictive analytics, not just historical reporting?",
      answer:
        "Yes, where your data supports it. We scope predictive or trend modeling as part of the engagement when it adds genuine decision-making value, not as a default feature.",
    },
    {
      question: "Will different departments see different views?",
      answer:
        "Yes. Role-based dashboard access means each team sees the metrics relevant to them, while leadership sees the consolidated cross-department view.",
    },
    {
      question: "How long before we see a return on a BI investment?",
      answer:
        "The first return (faster reporting cycles) comes as soon as the initial dashboards go live; deeper insight builds over the following months of use.",
    },
  ],

  cta: {
    title: "Ready to make decisions on evidence, not guesswork?",
    subtitle:
      "Tell us which decisions currently wait too long for data. We'll show you exactly what real-time visibility would change.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["ai-solutions", "custom-software-development"],
  relatedSolutions: ["erp-systems", "crm-systems"],
  relatedIndustries: ["manufacturing", "retail", "hospitals"],
};
