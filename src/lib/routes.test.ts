// @vitest-environment node
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
// Plain-JS build module shared by scripts/prerender.mjs and generate-feeds.mjs.
// @ts-expect-error -- untyped .mjs, imported only for its route list
import { STATIC_ROUTES } from "../../scripts/routes.mjs";

// Public routes that are intentionally not prerendered or put in the sitemap.
const EXCLUDED = new Set(["/share-your-story", "*"]);

describe("build route list", () => {
  it("covers every public static route declared in App.tsx", () => {
    const app = readFileSync(resolve(__dirname, "../App.tsx"), "utf8");
    const declared = [...app.matchAll(/<Route\s+path="(\/[^"]*)"/g)]
      .map((m) => m[1])
      .filter((p) => !p.startsWith("/admin") && !p.includes(":") && !EXCLUDED.has(p));

    const missing = declared.filter((p) => !STATIC_ROUTES.includes(p));
    expect(missing).toEqual([]);
  });

  it("has no route that App.tsx does not declare", () => {
    const app = readFileSync(resolve(__dirname, "../App.tsx"), "utf8");
    const unknown = (STATIC_ROUTES as string[]).filter((p) => !app.includes(`path="${p}"`));
    expect(unknown).toEqual([]);
  });
});
