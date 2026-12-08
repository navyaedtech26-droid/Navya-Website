import { Wrench } from "lucide-react";
import type { ServicePage } from "@/types";

export const devopsServicePage: ServicePage = {
  slug: "devops",
  category: "service",
  icon: Wrench,
  title: "DevOps",
  highlight: "Deployments without the dread",

  heroSubtitle:
    "If every release feels like a small emergency, the problem isn't your team. It's the absence of a pipeline built to catch mistakes before they reach production. We build the CI/CD, infrastructure, and monitoring that make shipping routine again.",

  heroImage: "/vector/devopps.avif",

  seoTitle: "DevOps & CI/CD Pipelines in Nepal | Navya EdTech",
  seoDescription:
    "CI/CD pipelines, infrastructure as code and monitoring for teams in Nepal, turning risky manual releases into routine deployments.",

  seoKeywords: [
    "DevOps services",
    "CI/CD pipeline setup Nepal",
    "infrastructure as code",
    "Kubernetes and containerization",
    "deployment automation",
    "monitoring and logging setup",
    "site reliability engineering",
  ],

  overview: {
    whatIsIt:
      "CI/CD pipelines, infrastructure as code, and monitoring built around your existing stack, engineered to make deployments fast, repeatable, and safe. Navya EdTech sets them up for businesses across Nepal.",
    whoNeedsIt:
      "Engineering teams whose releases are manual, whose incidents take too long to detect, or whose infrastructure is defined only in someone's memory.",
    businessValue:
      "Converts deployment anxiety and reactive firefighting into a predictable, monitored process your team can run without dreading it.",
    benefits: [
      "Automated CI/CD that turns releases into a routine, low-risk event",
      "Infrastructure as code that removes tribal knowledge as a single point of failure",
      "Containerized, orchestrated environments that scale predictably",
      "Monitoring and logging that catch problems before customers do",
    ],
  },

  businessProblem: {
    title: "Why are manual releases a risk your team absorbs every time?",
    highlight: "",
    intro:
      "Most engineering teams don't lack skill. They lack a pipeline that catches mistakes before they ship, and the manual gap keeps costing time and trust every release.",
    painPoints: [
      {
        title: "Every deployment is a manual, high-stakes process",
        description:
          "Without automated pipelines, releases depend on someone remembering every step correctly, and a missed one becomes an incident instead of a footnote.",
      },
      {
        title: "Infrastructure exists only in someone's head",
        description:
          "Server configuration and environment setup live in one engineer's memory rather than in code, making the whole team dependent on that person being available.",
      },
      {
        title: "Incidents are discovered by customers, not dashboards",
        description:
          "Without proper monitoring and alerting, the first sign of an outage is often a support ticket or a social media complaint, not an internal alert.",
      },
      {
        title: "Scaling environments takes days instead of minutes",
        description:
          "Provisioning a new environment or replicating production for testing is a manual, error-prone task that slows down every new initiative.",
      },
      {
        title: "Rollbacks are slower than the outage itself",
        description:
          "Without a proper deployment pipeline, reverting a bad release takes longer than the mistake that caused it, extending downtime unnecessarily.",
      },
      {
        title: "Releases are rare because they're risky",
        description:
          "Teams start shipping less often to avoid the pain of deployment, which slows down the business's ability to respond to customers and competitors.",
      },
    ],
  },

  implementation: {
    title: "What happens during the engagement",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what you're handed at the end.",
    deliverables: [
      "A documented assessment of your current deployment and infrastructure gaps",
      "CI/CD pipelines configured for your actual codebase and release cadence",
      "Infrastructure defined as code, version-controlled and reproducible",
      "Centralized monitoring, logging, and alerting wired into your team's existing tools",
      "Containerization and orchestration where it fits your workload, not by default",
      "Documentation and hands-on training so your team owns the pipeline going forward",
    ],
  },

  timeline: [
    {
      phase: "Assessment",
      duration: "3–5 days",
      description: "Audit of current deployment process, infrastructure, and monitoring gaps.",
    },
    {
      phase: "Pipeline design",
      duration: "1 week",
      description: "CI/CD and infrastructure-as-code architecture matched to your stack.",
    },
    {
      phase: "Implementation",
      duration: "2–5 weeks",
      description: "Staged rollout of pipelines, infrastructure code, and monitoring.",
    },
    {
      phase: "Handoff and training",
      duration: "1 week",
      description: "Documentation, team training, and a transition to ongoing ownership.",
    },
  ],

  faqs: [
    {
      question: "We're a small team. Is DevOps overkill for us?",
      answer:
        "Not necessarily. We scope the pipeline to your team's actual size and release frequency. A lightweight CI/CD setup for a small team looks very different from an enterprise pipeline, and we won't oversell you one you don't need.",
    },
    {
      question: "Will this disrupt our current development process?",
      answer:
        "We roll out changes incrementally, starting with the highest-risk gap, so your team keeps shipping throughout rather than pausing for a full overhaul.",
    },
    {
      question: "Do we need Kubernetes?",
      answer:
        "Only if your workload actually benefits from it. Many teams are well served by simpler container deployment. We'll recommend based on your actual scale, not by default.",
    },
    {
      question: "Who owns the pipeline after you're done?",
      answer:
        "Your team does. We document everything and train your engineers directly, so the pipeline isn't dependent on us being on retainer, though ongoing support is available if you want it.",
    },
    {
      question: "How quickly will we see fewer incidents?",
      answer:
        "Monitoring and alerting improvements show results almost immediately. Deployment risk reduction compounds over the following weeks as the new pipeline becomes the team's default habit.",
    },
  ],

  cta: {
    title: "Ready to make deployments boring again?",
    subtitle:
      "Tell us what breaks during your releases. We'll show you exactly what a proper pipeline removes.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["cloud-services", "it-consulting"],
  relatedSolutions: ["cloud-devops"],
  relatedIndustries: ["manufacturing", "hospitals"],
};
