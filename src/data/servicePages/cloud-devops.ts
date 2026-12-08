import { GitBranch } from "lucide-react";
import type { ServicePage } from "@/types";

export const cloudDevOpsServicePage: ServicePage = {
  slug: "cloud-devops",
  category: "solution",
  icon: GitBranch,
  title: "Cloud and DevOps",
  highlight: "Infrastructure and delivery, unified",

  heroSubtitle:
    "Cloud infrastructure and deployment pipelines are usually solved by two different vendors who don't talk to each other. We deliver both as one coherent system, secure infrastructure and the automated delivery pipeline that ships to it.",

  heroImage: "/vectors1/cloudsoln-clean.avif",

  seoTitle: "Cloud & DevOps as One Managed System | Navya EdTech",
  seoDescription:
    "Cloud infrastructure and delivery pipelines run as one managed system, so releases stay fast and reliable instead of two disconnected setups.",

  seoKeywords: [
    "cloud and DevOps solutions",
    "cloud infrastructure and CI/CD Nepal",
    "unified cloud deployment platform",
    "platform engineering services",
    "automated deployment pipeline",
    "managed cloud and DevOps for growing teams",
    "DevOps consulting and implementation",
  ],

  overview: {
    whatIsIt:
      "A unified cloud infrastructure and delivery pipeline (hosting, scaling, security, and automated deployment) designed and run as one coherent system. Navya EdTech designs and runs it for businesses across Nepal.",
    whoNeedsIt:
      "Growing engineering teams whose infrastructure and deployment process were bolted together over time by different people, with no single coherent design.",
    businessValue:
      "Removes the coordination gap between infrastructure and deployment, so releases are fast and infrastructure is stable, without one team's fix breaking the other's setup.",
    benefits: [
      "Infrastructure and deployment pipeline designed as one system",
      "Automated, secure infrastructure that scales with real demand",
      "Faster, lower-risk delivery through unified CI/CD pipelines",
      "One team accountable for both the platform and how code reaches it",
    ],
  },

  businessProblem: {
    title: "Why do disjointed infrastructure and delivery create friction nobody owns?",
    highlight: "",
    intro:
      "Most engineering teams end up with infrastructure and deployment tooling that were set up separately over time, and neither piece was designed with the other in mind.",
    painPoints: [
      {
        title: "Infrastructure changes break the deployment pipeline",
        description:
          "A server or network change made without deployment tooling in mind quietly breaks the release process, and nobody notices until the next deploy fails.",
      },
      {
        title: "Nobody owns the whole system end to end",
        description:
          "Infrastructure and CI/CD get managed by different people or vendors, so a cross-cutting problem falls into a gap nobody's specifically responsible for.",
      },
      {
        title: "Cost and reliability trade-offs are made in isolation",
        description:
          "Infrastructure decisions made without deployment frequency in mind, or pipeline decisions made without infrastructure cost in mind, lead to a system that's neither efficient nor reliable.",
      },
      {
        title: "Security gaps fall between the cracks",
        description:
          "Infrastructure security and pipeline security are often each other's blind spot, leaving an access control or secrets-management gap that neither side is watching.",
      },
      {
        title: "Scaling the team means scaling the confusion",
        description:
          "As more engineers touch either infrastructure or deployment without a unified design, the system becomes harder to reason about and slower to change safely.",
      },
    ],
  },

  implementation: {
    title: "What happens during the engagement",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what you're handed at the end.",
    deliverables: [
      "A documented assessment of current infrastructure and deployment friction points",
      "A unified architecture covering both hosting and delivery pipeline design",
      "Infrastructure as code and CI/CD pipelines configured to work together",
      "Cross-system monitoring, alerting, and security controls",
      "Cost and reliability trade-offs documented and optimized jointly",
      "Full documentation and training for ongoing team ownership",
    ],
  },

  timeline: [
    {
      phase: "Assessment",
      duration: "1 week",
      description: "Joint audit of infrastructure and deployment friction points.",
    },
    {
      phase: "Architecture design",
      duration: "1–2 weeks",
      description: "Unified infrastructure and pipeline design.",
    },
    {
      phase: "Implementation",
      duration: "3–6 weeks",
      description: "Staged rollout of the unified system.",
    },
    {
      phase: "Handoff",
      duration: "1 week",
      description: "Documentation, training, and transition to ongoing ownership.",
    },
  ],

  faqs: [
    {
      question: "We already have separate infrastructure and DevOps vendors. Can you take over both?",
      answer:
        "Yes. This is a common starting point. We assess the existing setup from both sides and typically consolidate ownership so the seam that was causing friction disappears.",
    },
    {
      question: "Do you manage the infrastructure ongoing, or hand it off after setup?",
      answer:
        "Both are available. Some clients prefer full documentation and internal handoff, others prefer we continue managing the unified system directly.",
    },
    {
      question: "Which cloud provider do you recommend?",
      answer:
        "It depends on your existing stack and team familiarity. We assess this honestly during the audit rather than defaulting to one provider.",
    },
    {
      question: "Will this reduce our cloud costs?",
      answer:
        "In most cases, yes. Planning infrastructure sizing and deployment frequency together typically removes waste that isolated decisions introduce, though the specific savings depend on your current setup.",
    },
    {
      question: "How disruptive is the transition to a unified system?",
      answer:
        "We roll out in stages, starting with the highest-friction point, so your team keeps shipping throughout rather than pausing for a full rebuild.",
    },
  ],

  cta: {
    title: "Ready to stop managing infrastructure and delivery separately?",
    subtitle:
      "Tell us where the friction shows up between your infrastructure and your releases. We'll show you what a unified system fixes.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["cloud-services", "devops"],
  relatedSolutions: ["digital-transformation"],
  relatedIndustries: ["manufacturing", "hospitals"],
};
