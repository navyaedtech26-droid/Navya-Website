import type { Faq } from "@/data/faqs";
import { business } from "@/data/business";

export const SITE_URL = "https://navyaedtech.com";
export const SITE_NAME = business.name;
const SITE_EMAIL = "navyaedtech26@gmail.com";

/**
 * Organization + LocalBusiness identity. Rendered on every page so search
 * engines and AI assistants resolve one entity for the brand. NAP and geo come
 * from src/data/business.ts, which mirrors the Google Business Profile.
 *
 * No openingHoursSpecification yet: the opening time matches the profile, but its
 * closing time and days are unconfirmed; wrong hours hurt. No priceRange or
 * aggregateRating either (unverified / no reviews to mark up).
 */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: business.legalName,
  alternateName: [...business.alternateNames],
  // Other businesses also trade as "Navya" (including one in Kathmandu); this
  // tells search engines and AI assistants which Navya this is.
  disambiguatingDescription:
    "Navya EdTech (Navya Edtech Pvt. Ltd.) is a software development company in Gwarko, Lalitpur, Nepal. It is not an education product.",
  url: SITE_URL,
  email: SITE_EMAIL,
  telephone: business.phone.e164,
  foundingDate: "2026",
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo.jpg`,
    width: 1254,
    height: 1254,
  },
  image: `${SITE_URL}/og-image.jpg`,
  slogan: "Digital transformation that drives growth.",
  // Owner-verified facts only (no outcomes or client claims): search engines
  // and AI assistants quote this description directly.
  description:
    "Navya EdTech (Navya Edtech Pvt. Ltd.) is a software development and IT services company in Gwarko, Lalitpur, Nepal, started in 2026. It builds websites, mobile apps, custom software and business systems such as ERP, CRM, billing and inventory for businesses in Nepal.",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.locality,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: business.geo.latitude,
    longitude: business.geo.longitude,
  },
  hasMap: business.mapsUrl,
  areaServed: [
    { "@type": "City", name: "Lalitpur" },
    { "@type": "City", name: "Kathmandu" },
    { "@type": "City", name: "Bhaktapur" },
    { "@type": "Country", name: "Nepal" },
  ],
  knowsAbout: [
    "Website Development",
    "E-Commerce",
    "CRM & ERP Systems",
    "Billing & Inventory Systems",
    "Business Intelligence Dashboards",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: SITE_EMAIL,
    telephone: business.phone.e164,
    availableLanguage: ["English", "Nepali"],
  },
  sameAs: [
    business.mapsUrl,
    "https://www.facebook.com/navyaedtech26",
    "https://www.instagram.com/navyaedtech/",
    "https://www.tiktok.com/@navyaedtech",
    "https://www.linkedin.com/company/navya-edtech/",
  ],
};

/**
 * WebSite entity — enables sitelinks/search box eligibility. `potentialAction`
 * points at the real /blog search (Blog.tsx reads `?q=` into its filter state
 * on mount), which is what makes the Sitelinks Search Box eligible rather than
 * just decorative markup.
 */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  // Google's site-name system reads name + alternateName from WebSite; this
  // is the supported way to say the site is also known as "Navya".
  alternateName: ["Navya", "NavyaEdTech"],
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

/**
 * Build a Service schema for a single service/solution detail page. Distinct
 * from `serviceListSchema` (an ItemList) — this is a first-class Service node
 * with its own @id and canonical URL, which is the correct shape for a page
 * that IS that service, rather than a page that catalogues several.
 */
export function serviceSchema(service: {
  title: string;
  description: string;
  path: string;
}) {
  const url = `${SITE_URL}${service.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    description: service.description,
    url,
    serviceType: service.title,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Nepal" },
  };
}

/**
 * Build an ItemList of Service entries, each provided by the Organization.
 * Surfaces the catalogue of offerings on the Services page so search engines
 * understand exactly what the business does.
 */
export function serviceListSchema(
  services: { title: string; description: string; path?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        // With a path, reuse the detail page's Service @id (see serviceSchema)
        // so the list entry and the page describe one entity, not two.
        ...(s.path ? { "@id": `${SITE_URL}${s.path}#service`, url: `${SITE_URL}${s.path}` } : {}),
        name: s.title,
        description: s.description,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Nepal" },
      },
    })),
  };
}

/** Build an FAQPage schema from a list of FAQ entries. */
export function faqPageSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/** Build a BlogPosting (Article) schema for a single post. */
export function articleSchema(post: {
  title: string;
  excerpt?: string | null;
  slug: string;
  author?: string | null;
  cover_image?: string | null;
  published_at?: string | null;
  updated_at?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt ?? undefined,
    // Google's Article rich-result eligibility requires an image — fall back
    // to the site's branded OG card so posts without a cover image still
    // qualify instead of silently dropping the field.
    image: post.cover_image ?? `${SITE_URL}/og-image.jpg`,
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.published_at ?? undefined,
    dateModified: post.updated_at ?? post.published_at ?? undefined,
    author: { "@type": "Organization", name: post.author ?? SITE_NAME },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };
}

/**
 * Build a WebPage entity for a given route. Emitted on every page by the Seo
 * component so each URL is a first-class node in the site graph, linked back to
 * the WebSite and Organization. `isPartOf` / `publisher` reference the global
 * entities by @id so search engines can stitch the graph together.
 */
export function webPageSchema(page: {
  title: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}) {
  const url = `${SITE_URL}${page.path}`;
  return {
    "@context": "https://schema.org",
    "@type": page.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    primaryImageOfPage: `${SITE_URL}/og-image.jpg`,
  };
}

/** Build a BreadcrumbList schema from ordered [name, path] pairs. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
