import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}



/**
 * Return `url` only if it uses a scheme that is safe to put in an `href`/`src`,
 * otherwise `null`. Relative URLs, anchors and query strings are always allowed;
 * absolute URLs must be http(s)/mailto/tel (plus `data:` for images when
 * `allowData` is set). This blocks `javascript:` (and `vbscript:`/`data:` text)
 * URLs, which React 18 does NOT strip on its own — the main XSS vector in our
 * hand-rolled Markdown renderer. Obfuscation via leading control characters or
 * whitespace (e.g. `java\nscript:`) is defeated by stripping them before the
 * scheme check.
 */
export function safeUrl(
  url: string,
  opts: { allowData?: boolean } = {}
): string | null {
  const raw = url.trim();
  if (!raw) return null;

  // Relative paths, fragments and queries can't carry an executable scheme.
  if (/^(?:[/?#]|\.\.?\/)/.test(raw)) return raw;

  // Strip chars browsers ignore but which can hide a scheme (controls + all
  // whitespace), e.g. "ja\tvascript:alert(1)", then look for an explicit scheme.
  const normalized = Array.from(raw)
    .filter((ch) => {
      const code = ch.codePointAt(0)!;
      return code > 0x20 && code !== 0x7f && !/\s/.test(ch);
    })
    .join("")
    .toLowerCase();
  const scheme = normalized.match(/^([a-z][a-z0-9+.-]*):/)?.[1];

  // No scheme and not caught above → treat as a relative URL (safe).
  if (!scheme) return raw;

  const allowed = new Set(["http", "https", "mailto", "tel"]);
  if (opts.allowData) allowed.add("data");
  return allowed.has(scheme) ? raw : null;
}

/** Two-letter monogram from a person's name (fallback: brand initials "NE"). */
export function authorInitials(name?: string | null): string {
  if (!name) return "NE";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "NE";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Strip markdown syntax down to plain text and truncate to `maxLen` chars on a
 * word boundary. Used to derive a meta description from post body content when
 * no author-written excerpt exists, so the tag never just repeats the title.
 */
export function plainTextExcerpt(
  markdown: string | null | undefined,
  maxLen = 160
): string | null {
  if (!markdown) return null;
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ") // fenced code blocks
    .replace(/`([^`]*)`/g, "$1") // inline code -> its text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links -> link text
    .replace(/^#{1,6}\s+/gm, "") // heading markers
    .replace(/[*_>#-]/g, " ") // remaining emphasis/quote/list markers
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return null;
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).replace(/\s+\S*$/, "") + "…";
}

/**
 * Fit CMS-authored text (a case-study summary, a post excerpt) into a meta
 * description: whole sentences up to `maxLen` when the first sentence fits,
 * otherwise a word-boundary cut with an ellipsis. Search engines truncate
 * around 155-160 characters, and a cut mid-word reads as broken.
 */
export function metaDescription(
  text: string | null | undefined,
  maxLen = 160
): string | null {
  if (!text) return null;
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return null;
  if (clean.length <= maxLen) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? [];
  let out = "";
  for (const s of sentences) {
    const next = (out + " " + s.trim()).trim();
    if (next.length > maxLen) break;
    out = next;
  }
  if (out.length >= 70) return out;
  return clean.slice(0, maxLen - 1).replace(/\s+\S*$/, "").replace(/[,;:–—-]$/, "") + "…";
}

/**
 * Ask an image CDN for a copy sized for where it's shown. Blog covers can be
 * pasted in as raw Pexels URLs, which serve the full original (one is
 * 5760x3840) to a ~400px card. Pexels resizes on the fly via query params;
 * any other URL is returned unchanged.
 */
export function sizedImage(url: string, width: number): string {
  try {
    const u = new URL(url);
    if (u.hostname !== "images.pexels.com") return url;
    if (!u.searchParams.has("w")) {
      u.searchParams.set("auto", "compress");
      u.searchParams.set("cs", "tinysrgb");
      u.searchParams.set("w", String(width));
    }
    return u.toString();
  } catch {
    return url;
  }
}

/**
 * "<name> | Navya EdTech", dropping the brand suffix when it would push the
 * title past ~60 characters, the point where Google starts truncating it.
 */
export function pageTitle(name: string, brand = "Navya EdTech", maxLen = 60): string {
  const full = `${name} | ${brand}`;
  return full.length <= maxLen ? full : name;
}

/**
 * Render an email address for on-page display so simple bots that regex-scan
 * page text for `user@domain.tld` don't harvest it, while a human can still
 * read (and mentally reassemble) the real address. `mailto:` hrefs are left
 * untouched — this only changes what's shown as text.
 */
export function obfuscateEmail(email: string): string {
  const [user, domain] = email.split("@");
  if (!domain) return email;
  return `${user} [at] ${domain.replace(/\./g, " [dot] ")}`;
}

/** Format an ISO timestamp as e.g. "Jun 18, 2026". Returns "" on bad input. */
export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
