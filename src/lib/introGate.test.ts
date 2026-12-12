import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

// The intro reveal's gate script is inline in index.html and allowed by a
// CSP hash. If the script changes without the hash, the browser silently
// blocks it and the intro never plays, so keep the two in lockstep.
describe("intro gate script", () => {
  const html = readFileSync(resolve(__dirname, "../../index.html"), "utf8");
  const inline = html.match(/<script>([\s\S]*?)<\/script>/);

  it("exists as the only inline script", () => {
    expect(inline).not.toBeNull();
    expect(html.match(/<script>/g)).toHaveLength(1);
  });

  it("is allowed by its sha256 in the CSP script-src", () => {
    const hash = createHash("sha256").update(inline![1], "utf8").digest("base64");
    // Read script-src from the CSP meta itself, not from the comments above it.
    const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]*)"/)?.[1] ?? "";
    const scriptSrc = csp.match(/script-src([^;]*);/)?.[1] ?? "";
    expect(scriptSrc).toContain(`'sha256-${hash}'`);
  });

  it("only runs the intro on the homepage, once per session", () => {
    const src = inline![1];
    expect(src).toContain('location.pathname!=="/"');
    expect(src).toContain("prefers-reduced-motion: reduce");
    expect(src).toContain("navigator.webdriver");
    expect(src).toContain("sessionStorage");
  });
});
