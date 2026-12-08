import type { LucideIcon } from "lucide-react";
import {
  Stethoscope,
  GraduationCap,
  Landmark,
  Store,
  Home,
  Factory,
  Building2,
  Plane,
  UtensilsCrossed,
  HeartHandshake,
} from "lucide-react";

export interface Industry {
  icon: LucideIcon;
  title: string;
  description: string;
  solutions: string[];
  /** Accent colour for the industry's icon badge (hex). */
  color: string;
  /** Slug of the dedicated /industries/:slug deep-dive page. */
  slug: string;
  image?: string;
}

export const industries: Industry[] = [
  {
    icon: Stethoscope,
    title: "Healthcare",
    description: "Patient records, appointments and hospital operations in one secure system",
    solutions: ["Electronic Health Records (EHR)", "Telemedicine Platforms", "Hospital Management Systems"],
    color: "#2DD4BF",
    slug: "hospitals",
    image: "/industries section/healthcare.avif",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Learning platforms that connect school staff, teachers and students",
    solutions: ["Learning Management Systems (LMS)", "Student Information Systems", "Virtual Classrooms"],
    color: "#6366F1",
    slug: "schools",
    image: "/industries section/education.avif",
  },
  {
    icon: Landmark,
    title: "Colleges and universities",
    description: "Admissions, scheduling and student records for large institutions",
    solutions: ["Student Information Systems (SIS)", "Course & Faculty Scheduling", "Admissions & Recruitment Platforms"],
    color: "#3B82F6",
    slug: "colleges",
    image: "/industries section/colleges-and-universities.avif",
  },
  {
    icon: Store,
    title: "Retail",
    description: "Point of sale, stock and customer data kept in sync across stores and online",
    solutions: ["Point of Sale (POS) Systems", "Inventory Management", "Customer Loyalty Programs"],
    color: "#F5A623",
    slug: "retail",
    image: "/industries section/retail.avif",
  },
  {
    icon: Home,
    title: "Real estate",
    description: "Tools to manage listings and properties and follow up on every lead",
    solutions: ["Real Estate CRM", "Property Management Systems", "Virtual Tour Platforms"],
    color: "#A78BFA",
    slug: "real-estate",
    image: "/industries section/real estate.avif",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description: "ERP and supply chain systems that show what is happening on the floor",
    solutions: ["Enterprise Resource Planning (ERP)", "Supply Chain Management", "IoT Monitoring"],
    color: "#F59E0B",
    slug: "manufacturing",
    image: "/industries section/manufacturing.avif",
  },
  {
    icon: Building2,
    title: "Hotels and resorts",
    description: "Direct booking and guest systems that cut commission on every stay",
    solutions: ["Direct Booking Engines", "Property Management Systems (PMS)", "Guest CRM & Loyalty Programs"],
    color: "#10B981",
    slug: "hotels",
    image: "/industries section/hotela and resorts.avif",
  },
  {
    icon: Plane,
    title: "Travel",
    description: "Booking, itinerary and CRM tools for travel agencies",
    solutions: ["Booking Engines", "Travel Agency CRM", "Itinerary Management"],
    color: "#F472B6",
    slug: "travel-agencies",
    image: "/industries section/travel.avif",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurants and cafes",
    description: "Your own ordering and reservations, instead of commission-heavy apps",
    solutions: ["Online Ordering Systems", "Table Reservation Platforms", "Kitchen & Inventory Management"],
    color: "#EC4899",
    slug: "restaurants",
    image: "/industries section/cafe and restaurants.avif",
  },
  {
    icon: HeartHandshake,
    title: "NGOs and nonprofits",
    description: "Donor, program and reporting systems that make impact easy to show",
    solutions: ["Donor Management (CRM)", "Program & Grant Tracking", "Impact Reporting Dashboards"],
    color: "#64748B",
    slug: "ngos",
    image: "/industries section/ngo.avif",
  },
];
