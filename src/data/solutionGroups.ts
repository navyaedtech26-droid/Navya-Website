// Solutions grouped by the business problem they solve, so a visitor can start
// from "what hurts" rather than from a product name. Every solution appears in
// exactly one group (enforced by solutionGroups.test.ts).
export const SOLUTION_GROUPS: { id: string; title: string; intro: string; slugs: string[] }[] = [
  {
    id: "operations",
    title: "Run day-to-day operations from one system",
    intro:
      "For businesses whose stock, invoices and departments live in separate spreadsheets and tools that never quite agree.",
    slugs: ["erp-systems", "inventory-management", "billing-invoicing"],
  },
  {
    id: "customers",
    title: "Win and keep customers",
    intro: "For teams losing leads between inboxes, phone calls and social media messages.",
    slugs: ["crm-systems", "social-media-growth"],
  },
  {
    id: "insight-and-training",
    title: "See what is happening and train your people",
    intro:
      "For owners making decisions from last month's reports, and organizations that need training to be tracked rather than assumed.",
    slugs: ["business-intelligence-analytics", "learning-management-systems"],
  },
  {
    id: "modernize",
    title: "Modernize what you already have",
    intro:
      "For businesses held back by paper processes, ageing software or infrastructure that makes every release a risk.",
    slugs: ["digital-transformation", "legacy-system-modernization", "cloud-devops"],
  },
];
