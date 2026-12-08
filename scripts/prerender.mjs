/**
 * Post-build prerenderer.
 *
 * The app is a client-rendered Vite SPA: the HTML a crawler first receives is
 * an empty <div id="root">, and all content + per-page meta tags are injected
 * by JS afterwards. Googlebot can render JS, but slowly and unreliably, and
 * social/link scrapers don't run JS at all — so every route would otherwise
 * share the homepage shell's tags.
 *
 * This script serves the freshly built `dist/`, drives a headless Chromium over
 * each public route, lets React + react-helmet-async render (and scrolls the
 * full page so `whileInView` reveal animations settle to opacity:1), then
 * snapshots the resulting HTML to dist/<route>/index.html. main.tsx detects the
 * baked markup and hydrates it instead of discarding it.
 *
 * Runs as a `postbuild` step. Locally it never fails the build: if Chromium is
 * missing or a route errors, it logs and moves on, leaving the plain SPA shell.
 * In CI (CI=true) a missing Supabase connection or any route that fails to
 * prerender fails the build, so a deploy can't silently ship unindexable pages.
 *
 *   node scripts/prerender.mjs
 */
import { createServer } from "node:http";
import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve, extname } from "node:path";
import { ROOT, SITE_URL, STATIC_ROUTES, IS_CI, loadEnv, fetchDynamicContent } from "./routes.mjs";

const DIST = resolve(ROOT, "dist");
// Untouched SPA shell, saved before "/" is prerendered over index.html. Also
// GitHub Pages' 404 page (see main()).
const SHELL = resolve(DIST, "404.html");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};


/** Minimal static file server for dist/, with SPA fallback to the shell. */
function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
      let filePath = resolve(DIST, "." + urlPath);
      // Extensionless path → the pristine shell, so every route renders from
      // scratch instead of hydrating whatever route was prerendered last.
      if (!extname(filePath) || !existsSync(filePath)) filePath = SHELL;
      const body = await readFile(filePath);
      res.writeHead(200, {
        "Content-Type": MIME[extname(filePath)] || "application/octet-stream",
      });
      res.end(body);
    } catch {
      res.writeHead(500);
      res.end("error");
    }
  });
  return new Promise((res) => {
    server.listen(0, "127.0.0.1", () => res({ server, port: server.address().port }));
  });
}

async function main() {
  if (!existsSync(resolve(DIST, "index.html"))) {
    console.warn("[prerender] dist/index.html missing — run the build first. Skipping.");
    return;
  }

  let puppeteer;
  try {
    puppeteer = (await import("puppeteer")).default;
  } catch {
    console.warn("[prerender] puppeteer not installed — skipping prerender.");
    return;
  }

  const env = loadEnv();
  const dynamic = await fetchDynamicContent(env);
  if (dynamic.status !== "ok") {
    const reason =
      dynamic.status === "unconfigured"
        ? "Supabase keys are not set"
        : `Supabase query failed: ${dynamic.error}`;
    if (IS_CI) throw new Error(`${reason} — blog posts and case studies would not be prerendered.`);
    console.warn(`[prerender] ${reason} — prerendering static routes only.`);
  }
  const routes = [
    ...STATIC_ROUTES,
    ...dynamic.caseStudies.map((c) => `/portfolio/${c.slug}`),
    ...dynamic.posts.map((p) => `/blog/${p.slug}`),
  ];

  // Keep the untouched SPA shell (empty #root) as 404.html before "/" overwrites
  // index.html. GitHub Pages serves 404.html, with HTTP 404, for any path that
  // has no prerendered file: the shell lets the client render the right route
  // (NotFound sets noindex) instead of hydrating the homepage's markup and
  // canonical, which a copy of the prerendered index.html would do.
  // `vite build` empties dist/, so the shell only exists already when this
  // script is re-run on its own — by then index.html is prerendered, so keep
  // the existing shell rather than copying the homepage over it.
  if (!existsSync(SHELL)) await copyFile(resolve(DIST, "index.html"), SHELL);

  const { server, port } = await startServer();
  const base = `http://127.0.0.1:${port}`;

  let browser;
  let ok = 0;
  try {
    browser = await puppeteer.launch({
      headless: "new",
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--use-gl=angle",
        "--use-angle=swiftshader",
      ],
    });

    for (const route of routes) {
      // Retry once: headless Chromium occasionally drops a frame mid-navigation
      // ("frame detached"), which is transient and succeeds on a second pass.
      let lastErr;
      for (let attempt = 0; attempt < 2; attempt++) {
        const page = await browser.newPage();
        try {
          await renderRoute(page, base, route);
          ok++;
          console.log(`[prerender] ✓ ${route}`);
          lastErr = null;
          break;
        } catch (err) {
          lastErr = err;
        } finally {
          await page.close().catch(() => {});
        }
      }
      if (lastErr) {
        console.warn(`[prerender] ✗ ${route}: ${lastErr.message ?? lastErr}`);
      }
    }
  } finally {
    // On Windows, Chromium can still hold its temp profile when we tear down,
    // making the cleanup unlink fail with EBUSY — never let that fail the build.
    if (browser) await browser.close().catch(() => {});
    server.close();
  }

  console.log(`[prerender] Prerendered ${ok}/${routes.length} routes.`);
  if (IS_CI && ok < routes.length) {
    // A route that silently ships as the empty shell is invisible to crawlers
    // that don't run JS, so a partial prerender must not deploy.
    throw new Error(`only ${ok}/${routes.length} routes prerendered`);
  }
}

/** Render a single route in `page` and write its snapshot into dist/. */
async function renderRoute(page, base, route) {
  await page.setViewport({ width: 1366, height: 1200 });
  await page.goto(base + route, {
    waitUntil: "networkidle0",
    timeout: 45000,
  });
  // Footer is the last thing on every public page — its presence means the
  // route finished rendering rather than still showing the route spinner.
  // No footer within the timeout means the route never finished rendering:
  // throw so the route is retried, then reported as failed, rather than
  // snapshotting a spinner.
  await page.waitForSelector("footer", { timeout: 15000 });

  // Scroll top→bottom→top so every whileInView reveal block fires its
  // (once-only) entrance animation and settles at opacity:1 before we snapshot;
  // otherwise below-the-fold content bakes in hidden.
  await autoScroll(page);
  await new Promise((r) => setTimeout(r, 600));

  // Neutralise framer-motion's pre-animation state. Reveal/entrance components
  // start at opacity:0 + a transform and animate in on view; any block the
  // scroll didn't settle would otherwise bake in HIDDEN, which a crawler may
  // treat as cloaked/hidden text. We only touch elements explicitly hidden via
  // inline opacity:0 (exactly framer's initial state) so decorative styling is
  // left alone. JS visitors still get the animations — framer re-applies its
  // styles on hydration.
  await page.evaluate(() => {
    document.querySelectorAll("[style]").forEach((el) => {
      const op = el.style.opacity;
      if (op !== "" && parseFloat(op) === 0) {
        el.style.opacity = "1";
        if (el.style.transform && el.style.transform !== "none") {
          el.style.transform = "none";
        }
      }
    });

    // ScrollProgress binds its transform to a live scroll-position spring
    // (see ScrollProgress.tsx) — it never settles to exactly the resting
    // value in time for this snapshot, but a fresh client mount always
    // starts at exactly scaleX(0). Baking any other number bakes a
    // hydration mismatch (a *present-but-different* style attribute, which
    // React warns on) — stripping the attribute avoids that, since a style
    // attribute *missing* from the server markup is silently added on
    // hydration instead of triggering a mismatch warning.
    document.querySelectorAll("[data-scroll-progress]").forEach((el) => {
      el.removeAttribute("style");
    });
  });

  // Canonical/og:url must point at the real site, not localhost. Helmet already
  // emits absolute SITE_URL links, so nothing to rewrite — but strip any
  // localhost that slipped into asset prefetch hints.
  let html = await page.content();
  html = html.replaceAll(base, SITE_URL);

  const outDir = route === "/" ? DIST : resolve(DIST, "." + route);
  await mkdir(outDir, { recursive: true });
  await writeFile(resolve(outDir, "index.html"), html, "utf8");

  // Canonicals and the sitemap use slash-less URLs (/about), but GitHub Pages
  // answers a bare directory path with a 301 to /about/. A sibling about.html
  // lets Pages serve /about directly with a 200, so every canonical URL is the
  // final URL. /about/ still resolves (to index.html, same canonical).
  if (route !== "/") {
    await writeFile(resolve(DIST, "." + route + ".html"), html, "utf8");
  }
}

/** Smoothly scroll to the bottom of the page in steps, then back to the top. */
async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = 400;
      const timer = setInterval(() => {
        window.scrollBy(0, step);
        y += step;
        if (y >= document.body.scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 80);
    });
  });
  // Give the last batch of reveals time to finish their 0.4s transition.
  await new Promise((r) => setTimeout(r, 500));
}

main().catch((err) => {
  console.error("[prerender] failed:", err);
  // Locally, never block the build over prerendering; in CI, fail the deploy.
  process.exit(IS_CI ? 1 : 0);
});
