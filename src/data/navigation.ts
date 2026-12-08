import type { NavLink } from "@/types";

export const navLinks: NavLink[] = [
  {
    label: "Services",
    // Group href = the "View all" link at the bottom of the dropdown.
    href: "/services",
    children: [
      { label: "Custom software development", href: "/services/custom-software-development", description: "Software built around how your business works" },
      { label: "Website development", href: "/services/websites", description: "Fast websites, portals and online stores" },
      { label: "Mobile app development", href: "/services/mobile-app-development", description: "Native and cross-platform apps for iOS and Android" },
      { label: "AI solutions", href: "/services/ai-solutions", description: "Chatbots, document automation and predictive analytics" },
      { label: "Cloud services", href: "/services/cloud-services", description: "Moving to and running on AWS, Azure or GCP" },
      { label: "UI/UX design", href: "/services/ui-ux-design", description: "Research, prototypes and design systems" },
      { label: "DevOps", href: "/services/devops", description: "CI/CD pipelines, infrastructure as code and monitoring" },
      { label: "IT consulting", href: "/services/it-consulting", description: "Technology plans tied to your business goals" },
      { label: "Dedicated developers", href: "/services/dedicated-developers", description: "Vetted developers who join your team" },
      {
        label: "Ebill Nepal",
        href: "/#ebill-nepal",
        description: "CBMS e-billing, offline POS and accounting for Nepal",
        iconSrc: "/brand/ebill/ebill-nepal-mark.svg",
      },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "Digital transformation", href: "/solutions/digital-transformation", description: "Bring scattered tools and processes into one system" },
      { label: "Legacy system modernization", href: "/solutions/legacy-system-modernization", description: "Replace outdated software in phases" },
      { label: "Custom ERP development", href: "/solutions/erp-systems", description: "Finance, HR, inventory and operations in one platform" },
      { label: "CRM systems", href: "/solutions/crm-systems", description: "Every lead and customer in one place" },
      { label: "Billing and invoicing", href: "/solutions/billing-invoicing", description: "Invoices that send and follow up on their own" },
      { label: "Learning management systems", href: "/solutions/learning-management-systems", description: "Deliver and track training" },
      { label: "Inventory management", href: "/solutions/inventory-management", description: "Live stock levels across locations" },
      { label: "Business intelligence and analytics", href: "/solutions/business-intelligence-analytics", description: "Dashboards built from your own data" },
      { label: "Cloud and DevOps", href: "/solutions/cloud-devops", description: "Infrastructure and releases managed together" },
      { label: "Social media and growth", href: "/solutions/social-media-growth", description: "Content, video and paid campaigns" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Schools", href: "/industries/schools", description: "Admissions, attendance, fees and parent communication" },
      { label: "Colleges and universities", href: "/industries/colleges", description: "Admissions, scheduling and student records" },
      { label: "Hospitals and clinics", href: "/industries/hospitals", description: "Booking, patient records and billing" },
      { label: "Manufacturing", href: "/industries/manufacturing", description: "Inventory, production and supply chain" },
      { label: "Hotels and resorts", href: "/industries/hotels", description: "Direct booking and guest systems" },
      { label: "Restaurants and cafes", href: "/industries/restaurants", description: "Your own ordering and reservations" },
      { label: "Retail", href: "/industries/retail", description: "Point of sale and stock kept in sync" },
      { label: "NGOs and nonprofits", href: "/industries/ngos", description: "Donor, program and reporting systems" },
      { label: "Real estate", href: "/industries/real-estate", description: "Listings, leads and CRM" },
      { label: "Travel agencies", href: "/industries/travel-agencies", description: "Booking and itinerary platforms" },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Canonical service/solution options shared by ContactForm, ConsultationModal, and Overview charts. */
export const CONSULTATION_SERVICE_OPTIONS: string[] = [
  ...(navLinks.find((l) => l.label === "Services")?.children?.map((c) => c.label) ?? []),
  ...(navLinks.find((l) => l.label === "Solutions")?.children?.map((c) => c.label) ?? []),
  "Not sure yet / General inquiry",
];

export const contactInfo = {
  email: "navyaedtech26@gmail.com",
  facebook: "Navya EdTech",
  facebookUrl: "https://www.facebook.com/navyaedtech26",
  instagram: "@navyaedtech",
  instagramUrl: "https://www.instagram.com/navyaedtech/",
  tiktok: "@navyaedtech",
  tiktokUrl: "https://www.tiktok.com/@navyaedtech",
  linkedin: "Navya EdTech",
  linkedinUrl: "https://www.linkedin.com/company/navya-edtech/",
  googleReviewUrl:
    "https://www.google.com/maps/place//data=!4m3!3m2!1s0x39eb19be697c9993:0x75f007ad4fb045ec!12e1?source=g.page.m.ia._&laa=nmx-review-solicitation-ia2",
};
