import { Receipt } from "lucide-react";
import type { ServicePage } from "@/types";

export const billingInvoicingServicePage: ServicePage = {
  slug: "billing-invoicing",
  category: "solution",
  icon: Receipt,
  title: "Billing and invoicing",
  highlight: "Payments that accelerate cash flow",

  heroSubtitle:
    "Every day between a completed job and a paid invoice is cash tied up you can't use. We build billing systems that generate, send, and chase invoices automatically, so cash flow depends on your terms, not on manual admin catching up.",

  heroImage: "/vectors1/billing-clean.avif",

  seoDescription:
    "Automated billing and invoicing software that generates, sends, and chases invoices for you, shortening your cash cycle and cutting admin hours.",

  seoKeywords: [
    "billing and invoicing software",
    "automated invoicing system Nepal",
    "recurring billing platform",
    "custom invoicing solution",
    "payment collection automation",
    "accounts receivable software",
    "invoice management system",
  ],

  overview: {
    whatIsIt:
      "An automated billing and invoicing system that generates, sends, and tracks payments against your actual pricing and payment terms. Navya EdTech builds these systems for businesses across Nepal.",
    whoNeedsIt:
      "Businesses currently generating invoices manually, chasing overdue payments by hand, or managing recurring billing through spreadsheets.",
    businessValue:
      "Shortens the gap between work completed and payment received, while removing the manual admin hours spent generating and tracking invoices.",
    benefits: [
      "Invoices generated and sent automatically on your schedule",
      "Automated payment reminders that reduce days-sales-outstanding",
      "Recurring and subscription billing handled without manual entry",
      "A clear, real-time view of what's paid, pending, and overdue",
    ],
  },

  businessProblem: {
    title: "Why is manual invoicing quietly extending your cash cycle?",
    highlight: "",
    intro:
      "Most businesses don't notice how much cash is tied up in a slow, manual billing process until they calculate exactly how long invoices actually sit unpaid.",
    painPoints: [
      {
        title: "Invoices go out late because someone has to remember to send them",
        description:
          "Without automation, invoice generation depends on a person's bandwidth that week, so delays compound before the payment clock even starts.",
      },
      {
        title: "Overdue payments are chased manually, if at all",
        description:
          "Following up on a late invoice means someone remembering to check, then drafting a reminder by hand, a task that's easy to deprioritize under pressure.",
      },
      {
        title: "Recurring billing is managed through spreadsheets",
        description:
          "Subscription or retainer clients get billed through manually re-created invoices each cycle, increasing both labor cost and the risk of a missed or incorrect charge.",
      },
      {
        title: "There's no single view of what's actually outstanding",
        description:
          "Without a centralized system, knowing exactly how much revenue is unpaid at any moment means manually checking multiple records.",
      },
      {
        title: "Payment errors damage client relationships",
        description:
          "Manually created invoices are prone to pricing or quantity mistakes that create friction with clients and delay payment even further while disputes are resolved.",
      },
      {
        title: "Reconciling payments against invoices is a manual chore",
        description:
          "Matching incoming bank payments to the correct invoice takes manual cross-checking, adding administrative overhead every single billing cycle.",
      },
    ],
  },

  implementation: {
    title: "What happens during the build",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what you're handed at the end.",
    deliverables: [
      "A documented billing process and pricing rule map before configuration begins",
      "Automated invoice generation matched to your actual billing cycle",
      "Configured reminder sequences for overdue payments",
      "Payment gateway integration for direct online payment",
      "Migrated historical client and invoice data",
      "Finance team training and a documented admin guide",
    ],
  },

  timeline: [
    {
      phase: "Process review",
      duration: "3–5 days",
      description: "Billing and pricing structure audit before configuration.",
    },
    {
      phase: "Build and configuration",
      duration: "2–3 weeks",
      description: "Invoice automation, reminders, and gateway integration.",
    },
    {
      phase: "Testing and migration",
      duration: "3–5 days",
      description: "Full-cycle testing and historical data migration.",
    },
    {
      phase: "Rollout and training",
      duration: "3–5 days",
      description: "Finance team training and a monitored first billing cycle.",
    },
  ],

  faqs: [
    {
      question: "Can the system handle both one-time and recurring billing?",
      answer:
        "Yes. The platform is built to handle project-based invoices, recurring subscriptions, and retainer billing within the same system.",
    },
    {
      question: "Will clients be able to pay directly from the invoice?",
      answer:
        "Yes, we integrate your preferred payment gateway so clients can pay online directly, and payments reconcile against the invoice automatically.",
    },
    {
      question: "How are overdue payments followed up?",
      answer:
        "Automated reminder sequences trigger at intervals you define, escalating tone as an invoice ages, without requiring manual tracking.",
    },
    {
      question: "Can you migrate our existing client and invoice history?",
      answer:
        "Yes. Historical billing data is migrated as part of the build so your records stay complete in the new system.",
    },
    {
      question: "Does this integrate with our existing accounting software?",
      answer:
        "In most cases, yes, through API integration, so billing data syncs with your accounting records rather than requiring double entry.",
    },
  ],

  cta: {
    title: "Ready to stop waiting on invoices you forgot to send?",
    subtitle:
      "Tell us how billing works today. We'll show you exactly what automation would recover in cash flow.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["custom-software-development"],
  relatedSolutions: ["crm-systems", "erp-systems"],
  relatedIndustries: ["hospitals", "schools", "retail"],
};
