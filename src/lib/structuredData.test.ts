import { describe, it, expect } from "vitest";
import {
  SITE_URL,
  SITE_NAME,
  serviceListSchema,
  serviceSchema,
  faqPageSchema,
  articleSchema,
  breadcrumbSchema,
  webPageSchema,
  websiteSchema,
  organizationSchema,
} from "@/lib/structuredData";
import { business } from "@/data/business";

describe("serviceListSchema", () => {
  it("builds an ItemList with 1-based positions and org provider refs", () => {
    const schema = serviceListSchema([
      { title: "Websites", description: "We build sites" },
      { title: "E-commerce", description: "We build shops" },
    ]);
    expect(schema["@type"]).toBe("ItemList");
    expect(schema.itemListElement).toHaveLength(2);
    expect(schema.itemListElement[0]).toMatchObject({
      position: 1,
      item: { "@type": "Service", name: "Websites" },
    });
    expect(schema.itemListElement[1].position).toBe(2);
    expect(schema.itemListElement[0].item.provider).toEqual({
      "@id": `${SITE_URL}/#organization`,
    });
  });

  it("handles an empty service list", () => {
    expect(serviceListSchema([]).itemListElement).toEqual([]);
  });
});

describe("serviceSchema", () => {
  it("builds a single Service node with a page-scoped @id", () => {
    const schema = serviceSchema({
      title: "Websites",
      description: "We build sites",
      path: "/services/websites",
    });
    expect(schema).toMatchObject({
      "@type": "Service",
      "@id": `${SITE_URL}/services/websites#service`,
      name: "Websites",
      description: "We build sites",
      url: `${SITE_URL}/services/websites`,
      serviceType: "Websites",
      provider: { "@id": `${SITE_URL}/#organization` },
    });
  });
});

describe("organizationSchema (local business entity)", () => {
  it("carries the Google Business Profile NAP, geo and map link", () => {
    expect(organizationSchema["@type"]).toEqual(["Organization", "LocalBusiness"]);
    expect(organizationSchema.legalName).toBe(business.legalName);
    expect(organizationSchema.telephone).toBe(business.phone.e164);
    expect(organizationSchema.address).toMatchObject({
      streetAddress: business.address.street,
      addressLocality: business.address.locality,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    });
    expect(organizationSchema.geo).toMatchObject(business.geo);
    expect(organizationSchema.hasMap).toBe(business.mapsUrl);
  });

  it("declares 'Navya' as an alternate name on both entities", () => {
    expect(organizationSchema.alternateName).toContain("Navya");
    expect(websiteSchema.alternateName).toContain("Navya");
  });
});

describe("websiteSchema", () => {
  it("exposes a SearchAction targeting the working blog search", () => {
    expect(websiteSchema.potentialAction).toMatchObject({
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    });
  });
});

describe("faqPageSchema", () => {
  it("maps each FAQ to a Question/Answer pair", () => {
    const schema = faqPageSchema([
      { question: "Q1?", answer: "A1" },
      { question: "Q2?", answer: "A2" },
    ]);
    expect(schema["@type"]).toBe("FAQPage");
    expect(schema.mainEntity).toHaveLength(2);
    expect(schema.mainEntity[0]).toMatchObject({
      "@type": "Question",
      name: "Q1?",
      acceptedAnswer: { "@type": "Answer", text: "A1" },
    });
  });
});

describe("articleSchema", () => {
  it("builds a BlogPosting with absolute canonical URLs", () => {
    const schema = articleSchema({
      title: "Hello",
      excerpt: "An intro",
      slug: "hello",
      author: "Jane",
      cover_image: "https://cdn/x.png",
      published_at: "2026-01-01T00:00:00Z",
      updated_at: "2026-02-01T00:00:00Z",
    });
    expect(schema).toMatchObject({
      "@type": "BlogPosting",
      headline: "Hello",
      description: "An intro",
      url: `${SITE_URL}/blog/hello`,
      datePublished: "2026-01-01T00:00:00Z",
      dateModified: "2026-02-01T00:00:00Z",
      author: { "@type": "Organization", name: "Jane" },
      mainEntityOfPage: `${SITE_URL}/blog/hello`,
    });
  });

  it("falls back to site name for author and to published date for modified", () => {
    const schema = articleSchema({
      title: "T",
      slug: "t",
      published_at: "2026-01-01T00:00:00Z",
    });
    expect(schema.author.name).toBe(SITE_NAME);
    expect(schema.dateModified).toBe("2026-01-01T00:00:00Z");
    expect(schema.description).toBeUndefined();
    // Falls back to the branded OG card so the post still qualifies for
    // Google's Article rich results, which require an image.
    expect(schema.image).toBe(`${SITE_URL}/og-image.jpg`);
  });
});

describe("webPageSchema", () => {
  it("builds a WebPage linked to the website and organization", () => {
    const schema = webPageSchema({
      title: "About | Navya EdTech",
      description: "Learn about us",
      path: "/about",
      type: "AboutPage",
    });
    expect(schema).toMatchObject({
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#webpage`,
      url: `${SITE_URL}/about`,
      name: "About | Navya EdTech",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    });
  });

  it("defaults to a generic WebPage type", () => {
    expect(webPageSchema({ title: "T", description: "D", path: "/" })["@type"]).toBe(
      "WebPage"
    );
  });
});

describe("breadcrumbSchema", () => {
  it("builds an ordered BreadcrumbList with absolute item URLs", () => {
    const schema = breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
    ]);
    expect(schema["@type"]).toBe("BreadcrumbList");
    expect(schema.itemListElement[0]).toEqual({
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`,
    });
    expect(schema.itemListElement[1].item).toBe(`${SITE_URL}/blog`);
  });
});

describe("serviceListSchema with paths", () => {
  it("links each entry to its detail page's Service @id", () => {
    const schema = serviceListSchema([
      { title: "ERP", description: "One platform", path: "/solutions/erp-systems" },
    ]);
    const item = schema.itemListElement[0].item as Record<string, unknown>;
    expect(item["@id"]).toBe(serviceSchema({ title: "ERP", description: "x", path: "/solutions/erp-systems" })["@id"]);
    expect(item.url).toBe(`${SITE_URL}/solutions/erp-systems`);
  });
});
