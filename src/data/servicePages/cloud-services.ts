import { Cloud } from "lucide-react";
import type { ServicePage } from "@/types";

export const cloudServicesServicePage: ServicePage = {
  slug: "cloud-services",
  category: "service",
  icon: Cloud,
  title: "Cloud services",
  highlight: "Infrastructure that scales without drama",

  heroSubtitle:
    "A server that goes down at the wrong moment doesn't just cost you uptime. It costs you the trust you spent months building. We design cloud infrastructure that stays invisible, because the best infrastructure is the kind nobody ever has to think about.",

  heroImage: "/vector/cloud-infrastructure.avif",

  seoTitle: "Cloud Services & Migration in Nepal | Navya EdTech",
  seoDescription:
    "Cloud migration, hosting and cost-controlled infrastructure on AWS, Azure or Google Cloud for businesses in Nepal, sized for your real traffic.",

  seoKeywords: [
    "cloud services for business",
    "AWS Azure GCP migration Nepal",
    "cloud infrastructure management",
    "serverless architecture",
    "cloud security and compliance",
    "cloud cost optimization",
    "scalable cloud hosting",
  ],

  overview: {
    whatIsIt:
      "Secure, scalable cloud infrastructure (migration, architecture, and ongoing management across AWS, Azure, and Google Cloud) built for your actual traffic and compliance needs. Navya EdTech provides it for businesses across Nepal.",
    whoNeedsIt:
      "Businesses outgrowing shared hosting, facing unpredictable traffic, or needing the security posture their customers and regulators now expect.",
    businessValue:
      "Removes downtime risk and unpredictable hosting cost, replacing both with infrastructure that scales automatically and bills for what you actually use.",
    benefits: [
      "Multi-region resilience that prevents costly downtime",
      "Serverless and auto-scaling architectures that match cost to real usage",
      "Encryption, access control and audit logging built in from the start",
      "Faster deployments through automated, repeatable infrastructure",
    ],
  },

  businessProblem: {
    title: "Why is fragile infrastructure a risk you don't see until it fails?",
    highlight: "",
    intro:
      "Most businesses only discover their infrastructure's weak points during an outage, a traffic spike, or a security audit, all moments when the cost of finding out is highest.",
    painPoints: [
      {
        title: "A single traffic spike takes the whole system down",
        description:
          "A viral post, a sale, or a seasonal surge overwhelms infrastructure that was never architected to scale automatically, turning a good day into an outage.",
      },
      {
        title: "You're paying for capacity you don't use",
        description:
          "Fixed server provisioning means paying around the clock for peak capacity that sits idle most of the time, a cost that compounds every month.",
      },
      {
        title: "Deployments are manual and risky",
        description:
          "Without CI/CD automation, every release is a manual, error-prone process that a junior mistake can turn into an incident.",
      },
      {
        title: "Security and compliance are an afterthought",
        description:
          "Data encryption, access controls, and audit trails get bolted on reactively after a client or regulator asks, instead of being designed in from the start.",
      },
      {
        title: "There's no visibility until something breaks",
        description:
          "Without monitoring and alerting, the first sign of a problem is often a customer complaint, not a dashboard warning your team caught in advance.",
      },
      {
        title: "One region, one point of failure",
        description:
          "Infrastructure hosted in a single location means a regional outage or provider incident takes your entire business offline with it.",
      },
    ],
  },

  implementation: {
    title: "What happens during the migration",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what you're handed at the end.",
    deliverables: [
      "A documented architecture diagram of the target cloud environment before migration begins",
      "A staged migration plan with rollback points at every step",
      "CI/CD pipelines configured for your actual deployment workflow",
      "Monitoring, alerting, and logging wired in from day one",
      "Security controls (encryption, access management, backups) documented and tested",
      "A handover package with full infrastructure documentation and a support plan",
    ],
  },

  timeline: [
    {
      phase: "Audit and architecture",
      duration: "1–2 weeks",
      description: "Current-state assessment and a target architecture design.",
    },
    {
      phase: "Migration prep",
      duration: "1–2 weeks",
      description: "Staging environment setup, pipeline configuration, and a rollback plan.",
    },
    {
      phase: "Migration and cutover",
      duration: "1–3 weeks",
      description: "Staged migration with monitoring at every checkpoint.",
    },
    {
      phase: "Stabilization",
      duration: "1–2 weeks",
      description: "Post-migration monitoring, tuning, and handover.",
    },
  ],

  faqs: [
    {
      question: "Which cloud provider should we use (AWS, Azure, or GCP)?",
      answer:
        "It depends on your existing stack, compliance requirements, and team familiarity. We assess this honestly during the audit rather than defaulting to one provider.",
    },
    {
      question: "Can you migrate us without downtime?",
      answer:
        "We plan for it: a staged migration with rollback points keeps the old system serving traffic until the new one is verified. If your setup needs a brief maintenance window, we tell you before we start.",
    },
    {
      question: "Will moving to the cloud actually reduce our hosting cost?",
      answer:
        "For workloads with variable traffic, usually yes. Serverless and auto-scaling architectures mean you stop paying for idle peak capacity. For steady, predictable load, the savings are more modest, and we'll tell you that honestly.",
    },
    {
      question: "Do you handle security compliance requirements like SOC 2 or GDPR?",
      answer:
        "We build the infrastructure controls (encryption, access management, audit logging) that compliance frameworks require, and can work alongside your compliance team on formal certification.",
    },
    {
      question: "Do you manage the infrastructure after migration, or just build it?",
      answer:
        "Both are available. Many clients hand over documentation and manage in-house; others prefer an ongoing management arrangement. We scope either based on your team's capacity.",
    },
  ],

  cta: {
    title: "Ready to stop worrying about your infrastructure?",
    subtitle:
      "Tell us what's breaking under load or costing too much to run. We'll show you exactly what a properly architected environment fixes.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["devops", "custom-software-development"],
  relatedSolutions: ["cloud-devops", "digital-transformation"],
  relatedIndustries: ["manufacturing", "hospitals", "colleges"],
};
