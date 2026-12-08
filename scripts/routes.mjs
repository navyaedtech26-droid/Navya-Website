/**
 * Single source of truth for the public, indexable routes used by the build
 * scripts (generate-feeds.mjs → sitemap/llms.txt, prerender.mjs → static HTML).
 *
 * Keep this in step with the public <Route>s in src/App.tsx —
 * src/lib/routes.test.ts fails if a public route is missing here.
 *
 * Admin, /share-your-story (a noindex form) and the 404 page are deliberately
 * excluded. Blog posts and case studies are fetched from Supabase below.
 */
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
export const ROOT = resolve(__dirname, "..");
export const SITE_URL = "https://navyaedtech.com";

export const STATIC_ROUTES = [
  "/",
  "/services",
  "/services/websites",
  "/services/custom-software-development",
  "/services/mobile-app-development",
  "/services/ai-solutions",
  "/services/cloud-services",
  "/services/ui-ux-design",
  "/services/devops",
  "/services/it-consulting",
  "/services/dedicated-developers",
  "/solutions",
  "/solutions/digital-transformation",
  "/solutions/legacy-system-modernization",
  "/solutions/erp-systems",
  "/solutions/crm-systems",
  "/solutions/billing-invoicing",
  "/solutions/learning-management-systems",
  "/solutions/inventory-management",
  "/solutions/business-intelligence-analytics",
  "/solutions/cloud-devops",
  "/solutions/social-media-growth",
  "/industries",
  "/industries/schools",
  "/industries/colleges",
  "/industries/hospitals",
  "/industries/manufacturing",
  "/industries/hotels",
  "/industries/restaurants",
  "/industries/retail",
  "/industries/ngos",
  "/industries/real-estate",
  "/industries/travel-agencies",
  "/portfolio",
  "/about",
  "/contact",
  "/blog",
  "/privacy-policy",
  "/terms",
];

/** True inside GitHub Actions (or any CI that sets CI=true). */
export const IS_CI = Boolean(process.env.CI);

/** Read .env (if present) without adding a dotenv dependency. */
export function loadEnv() {
  const env = { ...process.env };
  const file = resolve(ROOT, ".env");
  if (existsSync(file)) {
    for (const line of readFileSync(file, "utf8").split("\n")) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
      if (m && !env[m[1]]) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
  return env;
}

/**
 * Published blog posts and case studies from Supabase.
 *
 * `status` is "ok" (both queries succeeded), "unconfigured" (no Supabase keys)
 * or "failed" (keys present but a query errored). Callers decide what to do
 * with a non-ok status — in CI it should fail the build, because shipping a
 * sitemap or prerender without the dynamic pages silently de-indexes them.
 */
export async function fetchDynamicContent(env) {
  const url = env.VITE_SUPABASE_URL;
  const key = env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return { status: "unconfigured", posts: [], caseStudies: [] };
  try {
    const { createClient } = await import("@supabase/supabase-js");
    const supabase = createClient(url, key);
    const now = new Date().toISOString();
    const [posts, studies] = await Promise.all([
      supabase
        .from("blog_posts")
        .select("slug, title, excerpt, author, published_at, updated_at")
        .eq("status", "published")
        .lte("published_at", now)
        .order("published_at", { ascending: false }),
      supabase
        .from("case_studies")
        .select("slug, client, summary, published_at, updated_at")
        .eq("status", "published")
        .is("deleted_at", null)
        .order("published_at", { ascending: false }),
    ]);
    if (posts.error) throw posts.error;
    if (studies.error) throw studies.error;
    return { status: "ok", posts: posts.data ?? [], caseStudies: studies.data ?? [] };
  } catch (err) {
    return { status: "failed", error: err.message ?? String(err), posts: [], caseStudies: [] };
  }
}
