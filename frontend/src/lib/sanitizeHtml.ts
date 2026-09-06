import DOMPurify from "isomorphic-dompurify";

/** Formatting tags only — nothing else (no links, styles, JS, iframes). */
const ALLOWED_TAGS = [
  "p",
  "br",
  "h2",
  "h3",
  "h4",
  "strong",
  "b",
  "em",
  "i",
  "ul",
  "ol",
  "li",
] as const;

/**
 * Sanitize untrusted HTML for safe display via dangerouslySetInnerHTML.
 * Strips all tags/attributes outside the strict formatting allowlist.
 */
export function sanitizeHtml(dirty: string): string {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: [...ALLOWED_TAGS],
    ALLOWED_ATTR: [],
  });
}

/**
 * Convert untrusted HTML to a plain-text preview (no tags).
 * Collapses whitespace so multi-block HTML becomes a short readable string.
 */
export function stripHtmlToText(dirty: string): string {
  const stripped = DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  });
  return stripped.replace(/\s+/g, " ").trim();
}
