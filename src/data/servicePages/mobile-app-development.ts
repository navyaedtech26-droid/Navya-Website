import { Smartphone } from "lucide-react";
import type { ServicePage } from "@/types";

export const mobileAppDevelopmentServicePage: ServicePage = {
  slug: "mobile-app-development",
  category: "service",
  icon: Smartphone,
  title: "Mobile app development",
  highlight: "A permanent place on their screen",

  heroSubtitle:
    "A website earns a visit. An app earns a place on the home screen, a standing invitation back into your business every time it's unlocked. We build the native and cross-platform apps that make that invitation worth accepting.",

  heroImage: "/vector/mobile-dev.avif",

  seoDescription:
    "Native and cross-platform mobile apps engineered for real device conditions, offline support, push notifications, and secure logins.",

  seoKeywords: [
    "mobile app development",
    "iOS and Android app development Nepal",
    "React Native app development",
    "Flutter app development",
    "custom mobile app for business",
    "cross-platform app development",
    "app UI UX design",
  ],

  overview: {
    whatIsIt:
      "A native or cross-platform mobile application engineered for real device conditions, offline gaps, low bandwidth, and everyday interruptions. Navya EdTech builds mobile apps for businesses across Nepal.",
    whoNeedsIt:
      "Businesses whose customers or field staff need a fast, reliable pocket experience that a mobile website can't deliver.",
    businessValue:
      "Converts occasional web visitors into a retained, notifiable audience you can re-engage directly, without paying for reach every time.",
    benefits: [
      "Push notifications that bring customers back without ad spend",
      "Offline-capable workflows for field teams and patchy connections",
      "Secure biometric login and payment flows customers already trust",
      "A distribution channel you own, not one rented from a platform",
    ],
  },

  businessProblem: {
    title: "Why are you renting every customer touchpoint without an app?",
    highlight: "",
    intro:
      "A mobile website works, but it's a one-time visit with no memory. Most businesses don't notice what that costs until a competitor's app is the one sitting on the home screen instead.",
    painPoints: [
      {
        title: "There's no way to reach customers directly",
        description:
          "Without push notifications, every re-engagement depends on an email opening its way past a spam filter or an ad winning an auction, both costing money every time.",
      },
      {
        title: "Field staff lose functionality the moment signal drops",
        description:
          "A browser-based tool that requires constant connectivity fails exactly where it's needed most (warehouses, rural sites, basements), leaving staff to fall back on paper.",
      },
      {
        title: "Repeat customers face friction every single visit",
        description:
          "Re-entering payment details and re-logging in on a mobile browser adds seconds of friction that a saved, biometric-secured app session removes entirely.",
      },
      {
        title: "The brand looks secondary next to competitors with an app",
        description:
          "When a customer's phone shows a competitor's icon and not yours, the perception of scale and seriousness shifts, regardless of the underlying quality of your service.",
      },
      {
        title: "There's no offline continuity",
        description:
          "A dropped connection on a website means a blank screen. Without local data storage, a customer's in-progress order or a field worker's half-finished form is simply lost.",
      },
      {
        title: "You have no usage data to act on",
        description:
          "Without app analytics, you can't see which features customers actually use, where they drop off, or what's worth investing in next. Decisions stay guesses.",
      },
    ],
  },

  implementation: {
    title: "What happens during the build",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what you're handed at launch.",
    deliverables: [
      "A clickable prototype to validate the user journey before development starts",
      "Sprint demos on real devices, not just simulator screenshots",
      "Push notification and analytics infrastructure configured and ready to use",
      "App Store and Google Play submission handled end-to-end, including compliance requirements",
      "Crash reporting and performance monitoring wired in from day one",
      "Documentation and a support plan for post-launch updates and OS version changes",
    ],
  },

  timeline: [
    {
      phase: "Discovery and UX design",
      duration: "1–2 weeks",
      description: "User journey mapping, wireframes, and an approved clickable prototype.",
    },
    {
      phase: "Development",
      duration: "5–10 weeks",
      description: "Core build across the target platforms, in reviewable sprints.",
    },
    {
      phase: "QA and device testing",
      duration: "1–2 weeks",
      description: "Cross-device, cross-network testing and bug resolution.",
    },
    {
      phase: "Store launch",
      duration: "3–7 days",
      description: "Submission, review response, and a monitored go-live.",
    },
  ],

  faqs: [
    {
      question: "Should we build native apps or a cross-platform app?",
      answer:
        "It depends on your performance needs and budget. Cross-platform frameworks like React Native or Flutter cover most business apps well at lower cost; we recommend fully native only when the app demands it, and we'll tell you honestly which applies.",
    },
    {
      question: "How long does app store approval take?",
      answer:
        "Google Play review is typically same-day to a few days. Apple's App Store review usually takes 1–3 days, longer if there are compliance questions. We handle any back-and-forth on your behalf.",
    },
    {
      question: "Can the app work without an internet connection?",
      answer:
        "Yes, for workflows that need it. We build offline-first data handling so the app keeps functioning and syncs automatically once connectivity returns.",
    },
    {
      question: "Do you handle push notifications and analytics setup?",
      answer:
        "Yes. Both are wired in during the build, so you can send targeted notifications and see real usage data from day one, not as a later add-on.",
    },
    {
      question: "What happens when a new iOS or Android version breaks something?",
      answer:
        "We offer ongoing maintenance plans that cover OS compatibility updates, so the app keeps working as platforms evolve without you needing to notice.",
    },
  ],

  cta: {
    title: "Ready to own a permanent place on your customers' phones?",
    subtitle:
      "Tell us who needs the app and what they need it to do. We'll show you the fastest, most reliable way to build it.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["ui-ux-design", "custom-software-development"],
  relatedSolutions: ["crm-systems", "inventory-management"],
  relatedIndustries: ["retail", "restaurants", "travel-agencies", "hotels"],
};
