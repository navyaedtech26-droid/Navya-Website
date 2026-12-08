import { Server } from "lucide-react";
import type { ServicePage } from "@/types";

export const erpSystemsServicePage: ServicePage = {
  slug: "erp-systems",
  category: "solution",
  icon: Server,
  title: "Custom ERP development",
  highlight: "One platform for every department",

  heroSubtitle:
    "Finance runs one system, HR runs another, inventory a third, and every month-end close means reconciling all of them by hand. We build custom ERP systems that unify finance, HR, inventory, and operations into a single source of truth.",

  heroImage: "/vectors1/erpsolutions-clean.avif",

  seoDescription:
    "Custom ERP development that unifies finance, HR, inventory, and operations into one platform, replacing manual month-end reconciliation for good.",

  seoKeywords: [
    "custom ERP development",
    "custom ERP development Nepal",
    "ERP system development",
    "ERP development company Nepal",
    "enterprise resource planning solution",
    "unified business management system",
    "ERP for manufacturing and retail",
    "inventory finance HR integration",
    "ERP implementation services",
  ],

  overview: {
    whatIsIt:
      "A custom-built ERP platform that unifies finance, HR, inventory, and operations data into one system, configured around how your business actually runs. Navya EdTech builds custom ERP systems for businesses across Nepal.",
    whoNeedsIt:
      "Growing businesses running finance, HR, and operations on separate tools, where month-end reporting means manually reconciling numbers across systems.",
    businessValue:
      "Replaces the recurring cost of manual cross-departmental reconciliation with one platform that keeps every team's data in sync automatically.",
    benefits: [
      "One dashboard for finance, HR, inventory, and operations data",
      "Automated invoicing, payroll, and ledger posting",
      "Real-time, audit-ready reporting instead of month-end scrambles",
      "A system configured to your process, not a rigid generic module",
    ],
  },

  businessProblem: {
    title: "Why are disconnected departmental systems quietly draining your team?",
    highlight: "",
    intro:
      "Most growing businesses don't choose to run five separate systems. They accumulate them one department at a time, until nobody has one accurate view of the whole operation.",
    painPoints: [
      {
        title: "Month-end close means manual reconciliation across systems",
        description:
          "Finance pulls numbers from separate inventory, sales, and payroll tools and reconciles them by hand every month, turning a routine close into a multi-day scramble.",
      },
      {
        title: "HR, finance, and operations each see a different picture",
        description:
          "Headcount, payroll, and departmental budgets live in disconnected systems, so a simple cost question requires three different people to answer.",
      },
      {
        title: "Inventory and finance are never quite in sync",
        description:
          "Stock movements recorded in an inventory tool take time to reflect in the accounting ledger, creating a lag that makes real-time margin visibility impossible.",
      },
      {
        title: "Payroll and invoicing are manual, error-prone processes",
        description:
          "Without automation, payroll runs and invoice generation depend on manual data entry, increasing both the labor cost and the risk of a costly mistake.",
      },
      {
        title: "Audits take weeks instead of hours",
        description:
          "Producing an audit-ready report means assembling data from every disconnected system by hand, turning a routine compliance task into a major project.",
      },
      {
        title: "Growth multiplies the reconciliation burden",
        description:
          "Every new branch, product line, or hire adds more data that has to be manually reconciled across the same disconnected systems, compounding the problem as you scale.",
      },
    ],
  },

  implementation: {
    title: "What happens during the build",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what you're handed at the end.",
    deliverables: [
      "A documented process map across finance, HR, inventory, and operations before the build begins",
      "A working staging environment to review at every module milestone",
      "Automated payroll, invoicing, and ledger posting configured to your accounting rules",
      "Real-time, audit-ready reporting dashboards",
      "Role-based access so each department sees exactly what it needs",
      "Full documentation and training for every department using the system",
    ],
  },

  timeline: [
    {
      phase: "Process mapping",
      duration: "1–2 weeks",
      description: "Cross-departmental audit and ERP architecture design.",
    },
    {
      phase: "Core build",
      duration: "6–12 weeks",
      description: "Module development across finance, HR, inventory, and operations.",
    },
    {
      phase: "Data migration and testing",
      duration: "2–3 weeks",
      description: "Historical data migration and cross-department testing.",
    },
    {
      phase: "Rollout and training",
      duration: "1–2 weeks",
      description: "Department-by-department launch with hands-on training.",
    },
  ],

  faqs: [
    {
      question: "How is a custom ERP different from a platform like SAP or Odoo?",
      answer:
        "Off-the-shelf ERP platforms configure your business into their existing modules. A custom ERP is built around your specific processes from the start, avoiding the workarounds a generic platform often requires.",
    },
    {
      question: "Do we need to replace all our departmental systems at once?",
      answer:
        "No. Most ERP builds roll out department by department, so you see value from the first module before the next one is even built.",
    },
    {
      question: "How is our existing financial and HR data migrated?",
      answer:
        "We migrate historical data in stages with validation at each step, so the transition doesn't risk your existing financial or payroll records.",
    },
    {
      question: "Can the ERP integrate with our existing accounting or payroll provider?",
      answer:
        "In most cases, yes. We connect to existing tools through their APIs where full replacement isn't necessary or desired.",
    },
    {
      question: "How long before we see a return on an ERP investment?",
      answer:
        "The first return to look for is reduced reconciliation time at the first month-end close after the relevant module goes live.",
    },
  ],

  cta: {
    title: "Ready to stop reconciling systems by hand every month?",
    subtitle:
      "Tell us which departments feel the most disconnected. We'll show you exactly what a unified ERP would fix first.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["custom-software-development", "cloud-services"],
  relatedSolutions: ["inventory-management", "crm-systems", "business-intelligence-analytics", "legacy-system-modernization"],
  relatedIndustries: ["manufacturing", "hospitals", "retail"],
};
