import { Boxes } from "lucide-react";
import type { ServicePage } from "@/types";

export const inventoryManagementServicePage: ServicePage = {
  slug: "inventory-management",
  category: "solution",
  icon: Boxes,
  title: "Inventory management",
  highlight: "Real-time stock visibility",

  heroSubtitle:
    "A stockout costs a sale today. Overstock costs cash every day until it sells. Both come from the same root cause, not knowing your real inventory position. We build systems that replace the guesswork with real-time visibility.",

  heroImage: "/vectors1/inventory-clean.avif",

  seoDescription:
    "Real-time inventory management systems that track stock across every location and channel, cutting stockouts and reducing excess capital.",

  seoKeywords: [
    "inventory management system",
    "custom inventory software Nepal",
    "warehouse management system",
    "real-time stock tracking",
    "multi-location inventory software",
    "inventory and POS integration",
    "supply chain visibility system",
  ],

  overview: {
    whatIsIt:
      "A real-time inventory management system that tracks stock levels, movement, and reorder points across every location and sales channel. Navya EdTech builds these systems for businesses across Nepal.",
    whoNeedsIt:
      "Retailers, distributors, and manufacturers currently tracking stock through manual counts, spreadsheets, or disconnected point-of-sale systems.",
    businessValue:
      "Replaces reactive stock decisions (emergency reorders, surprise stockouts) with a live, accurate picture your team can act on before it becomes a problem.",
    benefits: [
      "Real-time stock visibility across every location and channel",
      "Automated reorder alerts before a stockout actually happens",
      "Elimination of manual stock counts and reconciliation errors",
      "Clear reporting on what's moving, what's dead stock, and why",
    ],
  },

  businessProblem: {
    title: "Why is poor stock visibility costing you in both directions?",
    highlight: "",
    intro:
      "Most businesses lose money on inventory from two opposite directions at once (stockouts that lose sales, and overstock that ties up cash), both caused by the same missing visibility.",
    painPoints: [
      {
        title: "Stockouts happen without warning",
        description:
          "Without real-time tracking, a popular item runs out mid-sales-cycle, and the business only finds out when a customer asks or an order fails.",
      },
      {
        title: "Overstock quietly ties up working capital",
        description:
          "Without demand visibility, purchasing defaults to over-ordering as a safety margin, tying up cash in stock that sits unsold for months.",
      },
      {
        title: "Manual stock counts are slow and unreliable",
        description:
          "Physical counts across multiple locations take staff hours and are prone to counting errors that throw off every subsequent decision.",
      },
      {
        title: "Multiple sales channels show different stock numbers",
        description:
          "A separate online store and physical POS with no shared inventory feed means overselling an item that's already sold out elsewhere.",
      },
      {
        title: "There's no visibility into what's actually moving",
        description:
          "Without sales-velocity data by SKU, slow-moving and dead stock go unnoticed for months, occupying warehouse space and tying up capital.",
      },
      {
        title: "Reordering depends on someone remembering to check",
        description:
          "Without automated reorder points, purchasing decisions rely on someone noticing low stock manually, a process that fails exactly when things get busy.",
      },
    ],
  },

  implementation: {
    title: "What happens during the build",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what you're handed at the end.",
    deliverables: [
      "A documented map of every location and sales channel before the system is designed",
      "Automated reorder-point logic configured to your real demand and supplier lead times",
      "POS and e-commerce integration so stock stays synced across every channel",
      "Migrated historical stock data for a clean starting point",
      "Sales-velocity and dead-stock reporting dashboards",
      "Staff training and a documented admin guide for ongoing use",
    ],
  },

  timeline: [
    {
      phase: "Audit",
      duration: "3–5 days",
      description: "Stock, channel, and current process assessment.",
    },
    {
      phase: "Build and integration",
      duration: "3–6 weeks",
      description: "System development and POS/channel integration.",
    },
    {
      phase: "Data migration and testing",
      duration: "1 week",
      description: "Historical data migration and full workflow testing.",
    },
    {
      phase: "Rollout and training",
      duration: "3–5 days",
      description: "Staff training and a monitored go-live.",
    },
  ],

  faqs: [
    {
      question: "Can this integrate with our existing POS system?",
      answer:
        "In most cases, yes. We integrate with your current POS and e-commerce platforms so stock data syncs automatically rather than requiring a full replacement.",
    },
    {
      question: "Do you support multiple warehouse or store locations?",
      answer:
        "Yes, multi-location tracking with per-location and aggregated views is a core part of the system design.",
    },
    {
      question: "How are reorder points determined?",
      answer:
        "We calculate them from your actual historical sales velocity and supplier lead times, not a generic fixed threshold, so alerts trigger at the right moment for your business.",
    },
    {
      question: "Can the system handle barcode or RFID scanning?",
      answer:
        "Yes, we can integrate barcode or RFID scanning for warehouse and receiving workflows where it improves speed and accuracy over manual entry.",
    },
    {
      question: "How long until we stop having unexpected stockouts?",
      answer:
        "Once the system is live with accurate reorder points, surprise stockouts should start dropping within the first full sales cycle.",
    },
  ],

  cta: {
    title: "Ready to stop guessing what's actually in stock?",
    subtitle:
      "Tell us where stockouts or overstock hurt the most. We'll show you exactly what real-time visibility would fix.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["custom-software-development", "mobile-app-development"],
  relatedSolutions: ["erp-systems", "business-intelligence-analytics"],
  relatedIndustries: ["retail", "manufacturing", "restaurants"],
};
