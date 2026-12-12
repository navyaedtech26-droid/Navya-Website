/**
 * Build-time generator for sitemap.xml, rss.xml, and llms.txt.
 *
 * Runs as a `prebuild` step. It pulls published blog posts from Supabase (when
 * configured) and writes all three files into `public/` so they ship with the
 * build. Locally, without Supabase credentials, it still emits the static
 * routes. In CI a missing key or a failed query fails the build instead: a
 * sitemap/llms.txt silently missing every blog post and case study is worse
 * than a red deploy.
 *
 *   node scripts/generate-feeds.mjs
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  ROOT,
  SITE_URL,
  STATIC_ROUTES,
  IS_CI,
  loadEnv,
  fetchDynamicContent,
} from "./routes.mjs";

const PUBLIC_DIR = resolve(ROOT, "public");

const SITE_NAME = "Navya EdTech";
const SITE_EMAIL = "navyaedtech26@gmail.com";
// Plain-JS mirror of src/data/business.ts (this script can't import .ts).
// Must match the Google Business Profile; update both together.
const BUSINESS = {
  legalName: "Navya Edtech Pvt. Ltd.",
  phone: "+977 974-7840213",
  address: "Gwarko, Lalitpur 44700, Bagmati Province, Nepal",
  mapsUrl: "https://www.google.com/maps?cid=8498300937795814892",
};
const SITE_DESCRIPTION =
  "Insights on web development, performance, e-commerce, and business systems from the Navya EdTech team.";

// One-line descriptions for llms.txt: plain statements of what each page
// covers, not marketing taglines, since a language model reading the file
// learns nothing from a slogan. Kept separate from src/data/servicePages
// and src/data/industryPages (which are .ts and import lucide-react icon
// components) so this plain-JS build script doesn't need a TypeScript loader
// just to read a title + note. Update alongside those files when a page's
// title or core pitch changes.
const SERVICE_LINKS = [
  { path: "/services/websites", title: "Website Development", note: "Marketing sites, e-commerce stores, and redesigns or migrations of existing sites, plus an admin dashboard for editing content on dynamic builds." },
  { path: "/services/custom-software-development", title: "Custom Software Development", note: "Software built around your own processes instead of a generic template." },
  { path: "/services/mobile-app-development", title: "Mobile App Development", note: "Native and cross-platform mobile apps built for offline gaps and low bandwidth." },
  { path: "/services/ai-solutions", title: "AI Solutions", note: "Chatbots, document parsers, and predictive models that remove a specific manual task." },
  { path: "/services/cloud-services", title: "Cloud Services", note: "Cloud migration, architecture, and ongoing management on AWS, Azure, and Google Cloud." },
  { path: "/services/ui-ux-design", title: "UI/UX Design", note: "User research, wireframes, prototypes, and design systems." },
  { path: "/services/devops", title: "DevOps", note: "CI/CD pipelines, infrastructure as code, and monitoring for your existing stack." },
  { path: "/services/it-consulting", title: "IT Consulting", note: "Technology audits, roadmaps, and vendor evaluation." },
  { path: "/services/dedicated-developers", title: "Dedicated Developers", note: "Vetted developers who join your team, without the hiring cycle." },
];

const SOLUTION_LINKS = [
  { path: "/solutions/digital-transformation", title: "Digital Transformation", note: "Replacing fragmented tools and manual processes with one connected set of systems." },
  { path: "/solutions/legacy-system-modernization", title: "Legacy System Modernization", note: "Replacing outdated, unsupported, or fragile systems with a secure, maintainable platform." },
  { path: "/solutions/erp-systems", title: "Custom ERP Development", note: "A custom ERP that unifies finance, HR, inventory, and operations in one system." },
  { path: "/solutions/crm-systems", title: "CRM Systems", note: "A custom CRM that tracks every lead and customer, built around your sales process." },
  { path: "/solutions/billing-invoicing", title: "Billing & Invoicing", note: "Automated invoicing and payment tracking against your own pricing and payment terms." },
  { path: "/solutions/learning-management-systems", title: "Learning Management Systems", note: "Platforms for delivering, tracking, and certifying training for staff, students, or paying learners." },
  { path: "/solutions/inventory-management", title: "Inventory Management", note: "Real-time stock levels, movement, and reorder points across locations and sales channels." },
  { path: "/solutions/business-intelligence-analytics", title: "Business Intelligence & Analytics", note: "Custom dashboards on a unified data layer for real-time operational visibility." },
  { path: "/solutions/cloud-devops", title: "Cloud & DevOps", note: "Hosting, scaling, security, and automated deployment run as one system." },
  { path: "/solutions/social-media-growth", title: "Social Media & Growth", note: "Content creation, video production, and paid campaigns tied to measurable growth." },
];

const INDUSTRY_LINKS = [
  { path: "/industries/schools", title: "Schools", note: "School management systems, LMS, parent portals, online admissions and fee payment, and school websites." },
  { path: "/industries/colleges", title: "Colleges & Universities", note: "Student information systems, LMS, course and faculty scheduling, and college websites." },
  { path: "/industries/hospitals", title: "Hospitals & Clinics", note: "Online appointment booking, electronic patient records, billing and insurance workflows, and patient portals." },
  { path: "/industries/manufacturing", title: "Manufacturing", note: "Inventory and materials tracking, production ERP, supplier and purchase order management, and BI dashboards." },
  { path: "/industries/hotels", title: "Hotels & Resorts", note: "Direct booking websites, property management systems, digital check-in, and guest CRM." },
  { path: "/industries/restaurants", title: "Restaurants & Cafes", note: "Direct online ordering, table reservations, kitchen display systems, and customer loyalty CRM." },
  { path: "/industries/retail", title: "Retail", note: "E-commerce storefronts, unified inventory, POS integration, and sales dashboards." },
  { path: "/industries/ngos", title: "NGOs & Nonprofits", note: "Donor CRM, online donations, program and beneficiary tracking, and nonprofit websites." },
  { path: "/industries/real-estate", title: "Real Estate", note: "Property listing websites, real estate CRM, property search alerts, and listing dashboards." },
  { path: "/industries/travel-agencies", title: "Travel Agencies", note: "Online booking engines, itinerary management, payment and deposit tracking, and travel websites." },
];

function xmlEscape(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildSitemap(posts, caseStudies) {
  // Static marketing pages carry no reliable modification date, so they get no
  // <lastmod> at all: stamping every URL with the build date on every deploy
  // teaches Google to ignore the field. Posts and case studies use their real
  // updated_at. changefreq/priority are omitted because Google ignores both.
  const entry = (path, date) => {
    const lastmod = (date ?? "").slice(0, 10);
    return (
      `  <url>\n    <loc>${SITE_URL}${xmlEscape(path)}</loc>\n` +
      (lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : "") +
      `  </url>`
    );
  };
  const urls = [
    ...STATIC_ROUTES.map((path) => entry(path)),
    ...caseStudies.map((c) => entry(`/portfolio/${c.slug}`, c.updated_at ?? c.published_at)),
    ...posts.map((p) => entry(`/blog/${p.slug}`, p.updated_at ?? p.published_at)),
  ];
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.join("\n") +
    `\n</urlset>\n`
  );
}

function buildRss(posts) {
  const items = posts
    .map((p) => {
      const link = `${SITE_URL}/blog/${xmlEscape(p.slug)}`;
      const date = p.published_at ? new Date(p.published_at).toUTCString() : "";
      return (
        `    <item>\n` +
        `      <title>${xmlEscape(p.title)}</title>\n` +
        `      <link>${link}</link>\n` +
        `      <guid isPermaLink="true">${link}</guid>\n` +
        // RSS 2.0 <author> must be an email address; a display name goes in
        // Dublin Core's dc:creator instead.
        (p.author ? `      <dc:creator>${xmlEscape(p.author)}</dc:creator>\n` : "") +
        (date ? `      <pubDate>${date}</pubDate>\n` : "") +
        (p.excerpt ? `      <description>${xmlEscape(p.excerpt)}</description>\n` : "") +
        `    </item>`
      );
    })
    .join("\n");

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">\n` +
    `  <channel>\n` +
    `    <title>${xmlEscape(SITE_NAME)} — Blog</title>\n` +
    `    <link>${SITE_URL}/blog</link>\n` +
    `    <description>${xmlEscape(SITE_DESCRIPTION)}</description>\n` +
    `    <language>en</language>\n` +
    `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />\n` +
    `    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>\n` +
    (items ? `${items}\n` : "") +
    `  </channel>\n</rss>\n`
  );
}

/**
 * llms.txt (https://llmstxt.org) — a curated, human-readable map of the site
 * for LLMs and AI answer engines that can't (or won't) crawl and render the
 * full JS app the way Googlebot does. Markdown link list, not XML, so it's
 * built separately from the sitemap even though the input data overlaps.
 */
function buildLlmsTxt(posts, caseStudies) {
  const section = (heading, links) =>
    `## ${heading}\n\n` +
    links
      .map(
        (l) =>
          `- [${l.title}](${SITE_URL}${l.path})` + (l.note ? `: ${l.note}` : "")
      )
      .join("\n") +
    "\n";

  // Excerpts are written for blog cards, not a plain-text index — trim to the
  // first sentence so llms.txt stays a scannable one-liner per entry.
  const firstSentence = (text) => {
    if (!text) return "";
    text = text.replace(/\s+/g, " ").trim();
    const match = text.match(/^.*?[.!?](?=\s|$)/);
    return (match ? match[0] : text).trim();
  };

  const blogSection =
    posts.length > 0
      ? section(
          "Blog",
          [
            { path: "/blog", title: "All posts", note: "Articles on websites, software and business systems in Nepal." },
            ...posts.slice(0, 20).map((p) => ({
              path: `/blog/${p.slug}`,
              title: p.title,
              note: firstSentence(p.excerpt),
            })),
          ]
        )
      : "";

  const portfolioSection = section("Portfolio", [
    { path: "/portfolio", title: "Portfolio", note: "Case studies of projects we have delivered." },
    ...caseStudies.map((c) => ({
      path: `/portfolio/${c.slug}`,
      title: `${c.client} case study`,
      note: firstSentence(c.summary),
    })),
  ]);

  // Only owner-verified facts belong here: AI assistants quote this file
  // verbatim. No track-record numbers, seniority or SLA claims.
  return (
    `# ${SITE_NAME}\n\n` +
    `> ${SITE_NAME} (${BUSINESS.legalName}, also known as Navya) is a software development ` +
    `and IT services company in Gwarko, Lalitpur, Nepal, started in 2026. Despite the name it ` +
    `is not an education product: it builds websites, mobile apps, custom software and ` +
    `business systems (ERP, CRM, billing, inventory, BI) for businesses in Nepal, including ` +
    `schools and colleges.\n\n` +
    `Office in Gwarko, Lalitpur, working with clients across the Kathmandu Valley and Nepal. ` +
    `It is a separate company from other businesses that use the name Navya. We sign NDAs ` +
    `before sensitive discussions, reply within 24 hours of a first message, share a milestone ` +
    `timeline after the discovery call, and support systems after launch.\n\n` +
    `- Address: ${BUSINESS.address}\n` +
    `- Phone: ${BUSINESS.phone}\n` +
    `- Email: ${SITE_EMAIL}\n` +
    `- Google Maps: ${BUSINESS.mapsUrl}\n\n` +
    section("Services", [
      { path: "/services", title: "All services", note: "Overview of the software, cloud and IT services we offer." },
      ...SERVICE_LINKS,
    ]) +
    "\n" +
    section("Solutions", [
      { path: "/solutions", title: "All solutions", note: "Overview of the business systems we build." },
      ...SOLUTION_LINKS,
    ]) +
    "\n" +
    section("Industries", [
      { path: "/industries", title: "All industries", note: "Overview of the sectors we build software for in Nepal." },
      ...INDUSTRY_LINKS,
    ]) +
    "\n" +
    section("Company", [
      { path: "/about", title: "About", note: "Who we are and how we work." },
      { path: "/contact", title: "Contact", note: "Get in touch or book a call." },
      { path: "/", title: "Home", note: "Overview of services and solutions." },
    ]) +
    "\n" +
    portfolioSection +
    "\n" +
    (blogSection ? blogSection + "\n" : "") +
    section("Optional", [
      { path: "/privacy-policy", title: "Privacy Policy", note: "" },
      { path: "/terms", title: "Terms", note: "" },
    ])
  );
}

async function main() {
  const env = loadEnv();
  const { status, error, posts, caseStudies } = await fetchDynamicContent(env);

  if (status !== "ok") {
    const reason =
      status === "unconfigured" ? "Supabase keys are not set" : `Supabase query failed: ${error}`;
    if (IS_CI) {
      // Fail loudly: deploying a sitemap without the posts and case studies
      // would drop them from search.
      throw new Error(`${reason}. Refusing to write feeds without dynamic content.`);
    }
    if (status === "failed") {
      // Keep the last good files rather than overwriting them with a partial set.
      console.warn(`[feeds] ${reason} — keeping the existing sitemap.xml, rss.xml and llms.txt.`);
      return;
    }
    console.warn(`[feeds] ${reason} — emitting static routes only.`);
  }

  writeFileSync(resolve(PUBLIC_DIR, "sitemap.xml"), buildSitemap(posts, caseStudies), "utf8");
  writeFileSync(resolve(PUBLIC_DIR, "rss.xml"), buildRss(posts), "utf8");
  writeFileSync(resolve(PUBLIC_DIR, "llms.txt"), buildLlmsTxt(posts, caseStudies), "utf8");

  console.log(
    `[feeds] Wrote sitemap.xml (${STATIC_ROUTES.length + caseStudies.length + posts.length} urls), ` +
      `rss.xml (${posts.length} posts), and llms.txt.`
  );
}

main().catch((err) => {
  console.error("[feeds] generation failed:", err.message ?? err);
  // Locally, never block a build over feeds; in CI, a broken feed must stop
  // the deploy (see the status check above).
  process.exit(IS_CI ? 1 : 0);
});
