import { GraduationCap } from "lucide-react";
import type { ServicePage } from "@/types";

export const learningManagementSystemsServicePage: ServicePage = {
  slug: "learning-management-systems",
  category: "solution",
  icon: GraduationCap,
  title: "Learning management systems",
  highlight: "Training that scales and tracks itself",

  heroSubtitle:
    "Training delivered over email and shared folders has no record of who actually completed it, or whether it worked. We build learning management systems that deliver, track, and prove training at scale.",

  heroImage: "/vectors1/lms-clean.avif",

  seoDescription:
    "Custom learning management systems that deliver, track, and certify training at scale, replacing untracked email and folder-based training.",

  seoKeywords: [
    "learning management system development",
    "custom LMS software Nepal",
    "corporate training platform",
    "e-learning platform development",
    "employee training tracking system",
    "online course platform",
    "LMS for schools and institutions",
  ],

  overview: {
    whatIsIt:
      "A custom learning management system for delivering, tracking, and certifying training, for employees, students, or paying learners. Navya EdTech builds custom LMS platforms for schools, colleges, and businesses across Nepal.",
    whoNeedsIt:
      "Organizations delivering training through email, shared drives, or in-person sessions with no way to track completion or measure outcomes.",
    businessValue:
      "Converts untracked, one-off training delivery into a scalable system with completion records, assessments, and a real audit trail.",
    benefits: [
      "Training delivered consistently at scale, not session by session",
      "Completion and assessment tracking for every learner",
      "Certification records ready for compliance or client audits",
      "A platform that can become a new revenue channel, if desired",
    ],
  },

  businessProblem: {
    title: "Why is untracked training a risk you only notice after it fails?",
    highlight: "",
    intro:
      "Most organizations don't lack training content. They lack a system that proves it was delivered, completed, and actually understood.",
    painPoints: [
      {
        title: "There's no record of who completed what training",
        description:
          "Training delivered over email or in a live session leaves no reliable completion record, so a compliance audit or client question has no clear answer.",
      },
      {
        title: "Onboarding new hires or students doesn't scale",
        description:
          "Repeating the same live training session for every new hire or cohort consumes staff time that a self-paced system would eliminate entirely.",
      },
      {
        title: "There's no way to measure if training actually worked",
        description:
          "Without built-in assessments, training completion is assumed rather than verified, leaving skill or knowledge gaps undetected until they cause a real problem.",
      },
      {
        title: "Content is scattered across drives, emails, and decks",
        description:
          "Training material lives in disconnected files with different versions floating around, making it unclear which version is current or complete.",
      },
      {
        title: "Certifications are tracked manually, if at all",
        description:
          "Compliance certifications and renewal deadlines are tracked in spreadsheets, creating a real risk of an expired certification going unnoticed.",
      },
      {
        title: "There's no path to monetize training expertise",
        description:
          "Organizations with genuinely valuable training content have no platform to package and sell it as a course to a wider audience.",
      },
    ],
  },

  implementation: {
    title: "What happens during the build",
    highlight: "",
    intro:
      "No black box. Here's what you're involved in, and what you're handed at the end.",
    deliverables: [
      "A documented training needs assessment before course structure is designed",
      "Migrated and restructured training content into the new platform",
      "Assessment and quiz logic tied to each course module",
      "Automated certification tracking with renewal alerts",
      "Completion and performance dashboards for administrators",
      "Admin training and documentation for adding future courses",
    ],
  },

  timeline: [
    {
      phase: "Needs assessment",
      duration: "3–5 days",
      description: "Training audience, content, and certification requirements review.",
    },
    {
      phase: "Platform build",
      duration: "3–6 weeks",
      description: "Course structure, assessments, and certification logic development.",
    },
    {
      phase: "Content migration",
      duration: "1–2 weeks",
      description: "Existing training material restructured into the platform.",
    },
    {
      phase: "Pilot and full rollout",
      duration: "1–2 weeks",
      description: "Small-group pilot, refinement, then full-scale launch.",
    },
  ],

  faqs: [
    {
      question: "Can you migrate our existing training content into the new platform?",
      answer:
        "Yes. Existing decks, documents, and videos are restructured into the platform's course format as part of the build.",
    },
    {
      question: "Do you build the training content itself, or just the platform?",
      answer:
        "Primarily the platform. We structure and migrate your existing content, and can advise on instructional design, but content creation is typically scoped separately if extensive new material is needed.",
    },
    {
      question: "Can this track compliance certifications and renewal deadlines?",
      answer:
        "Yes. Automated certification tracking with renewal alerts is a core part of the platform for compliance-driven training.",
    },
    {
      question: "Could we eventually sell courses to external learners on this platform?",
      answer:
        "Yes, if that's a goal. We can scope payment integration and external access controls so the same platform supports both internal and paid external training.",
    },
    {
      question: "Is the platform accessible on mobile devices?",
      answer:
        "Yes, the platform is built mobile-responsive so learners can complete training on whatever device is convenient for them.",
    },
  ],

  cta: {
    title: "Ready to prove your training actually happened?",
    subtitle:
      "Tell us how training is delivered today. We'll show you exactly what a tracked, scalable system would fix.",
    buttonLabel: "Book a strategy call",
  },

  relatedServices: ["custom-software-development", "mobile-app-development"],
  relatedSolutions: ["business-intelligence-analytics"],
  relatedIndustries: ["schools", "colleges", "ngos"],
};
