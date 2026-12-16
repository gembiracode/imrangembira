import sanitizeHtml from "sanitize-html";
import { CONTENT_REVALIDATE_SECONDS } from "@/app/data/config";

export function docIdFromUrl(url: string | null | undefined): string | null {
  const m = (url ?? "").match(/docs\.google\.com\/document\/d\/([\w-]+)/);
  return m ? m[1] : null;
}

// Google wraps links as https://www.google.com/url?q=<real>&sa=...; unwrap them.
function unwrapGoogleLink(href: string): string {
  try {
    const url = new URL(href);
    if (url.hostname.endsWith("google.com") && url.pathname === "/url") {
      return url.searchParams.get("q") ?? href;
    }
  } catch {
    // relative or malformed link: keep as is
  }
  return href;
}

// Fetch a Google Doc (shared as "Anyone with the link") and turn it into clean article HTML.
export async function fetchDocHtml(docUrl: string | null | undefined): Promise<string | null> {
  const id = docIdFromUrl(docUrl);
  if (!id) return null;

  try {
    const res = await fetch(`https://docs.google.com/document/d/${id}/export?format=html`, {
      next: { revalidate: CONTENT_REVALIDATE_SECONDS },
    });
    if (!res.ok || !(res.headers.get("content-type") ?? "").includes("text/html")) return null;
    let html = await res.text();

    const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    html = body ? body[1] : html;

    // Google wraps each picture in a sizing <span>. Unwrap it, so the picture counts as
    // content of its paragraph and the paragraph is not dropped as empty below.
    html = html.replace(/<span[^>]*>\s*(<img[^>]*>)\s*<\/span>/gi, "$1");

    // Google exports bold/italic as styled spans: keep them as real tags.
    html = html
      .replace(/<span[^>]*style="[^"]*font-weight:\s*700[^"]*"[^>]*>([\s\S]*?)<\/span>/gi, "<strong>$1</strong>")
      .replace(/<span[^>]*style="[^"]*font-style:\s*italic[^"]*"[^>]*>([\s\S]*?)<\/span>/gi, "<em>$1</em>");

    const clean = sanitizeHtml(html, {
      allowedTags: ["h2", "h3", "h4", "p", "br", "ul", "ol", "li", "strong", "em", "a", "blockquote", "img", "hr"],
      allowedAttributes: { a: ["href"], img: ["src", "alt", "loading", "decoding"] },
      allowedSchemes: ["https", "http", "mailto"],
      // Google's HTML export embeds pictures as data: URIs, so images need that scheme too.
      allowedSchemesByTag: { img: ["https", "data"] },
      transformTags: {
        h1: "h2",
        a: (tagName, attribs) => ({
          tagName,
          attribs: { href: unwrapGoogleLink(attribs.href ?? "") },
        }),
        // Article pictures load only when scrolled near, so they don't slow the first view.
        img: (tagName, attribs) => ({
          tagName,
          attribs: { ...attribs, loading: "lazy", decoding: "async" },
        }),
      },
      // Only real image data, never other data: content.
      exclusiveFilter: (frame) =>
        (frame.tag === "img" && /^data:/i.test(frame.attribs.src ?? "") && !/^data:image\/(jpeg|png|gif|webp);base64,/i.test(frame.attribs.src ?? "")) || frame.tag === "p" && !frame.text.trim() && !frame.mediaChildren.length,
    });

    // The rest of the site expects plain <h2>…</h2> for the table of contents.
    return clean.replace(/<h2>\s*/g, "<h2>").trim();
  } catch {
    return null;
  }
}
