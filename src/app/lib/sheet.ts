import { ALLOWED_IMAGE_HOSTS, CONTENT_REVALIDATE_SECONDS, CONTENT_SHEET_ID } from "@/app/data/config";

export type SheetRow = Record<string, string>;

// Parse CSV text (RFC 4180: quoted fields, "" escapes, newlines inside quotes).
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

// Read one tab of the content sheet. Returns null when the sheet can't be read
// (not shared, offline, wrong id), so callers can fall back to local data.
export async function fetchSheetTab(tab: string): Promise<SheetRow[] | null> {
  if (!CONTENT_SHEET_ID) return null;
  const url =
    `https://docs.google.com/spreadsheets/d/${CONTENT_SHEET_ID}/gviz/tq` +
    `?tqx=out:csv&headers=1&sheet=${encodeURIComponent(tab)}`;

  try {
    const res = await fetch(url, { next: { revalidate: CONTENT_REVALIDATE_SECONDS } });
    if (!res.ok) return null;
    const type = res.headers.get("content-type") ?? "";
    if (!type.includes("csv")) return null; // a sign-in page means the sheet isn't shared
    const [header, ...body] = parseCsv(await res.text());
    if (!header) return [];
    const keys = header.map((h) => h.trim());
    return body
      .filter((cells) => cells.some((c) => c.trim() !== ""))
      .map((cells) => Object.fromEntries(keys.map((k, i) => [k, (cells[i] ?? "").trim()])));
  } catch {
    return null;
  }
}

export function isShown(value: string | undefined): boolean {
  if (value === undefined || value === "") return true;
  return !["false", "0", "no", "tidak"].includes(value.toLowerCase());
}

export function orNull(value: string | undefined): string | null {
  return value && value.trim() !== "" ? value.trim() : null;
}

export function toNumber(value: string | undefined, fallback = 0): number {
  const n = Number((value ?? "").replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && value !== "" ? n : fallback;
}

// Accepts 2026-12-14, 14/12/2026, 12/14/2026 or anything Date can read. Returns YYYY-MM-DD or null.
export function toIsoDate(value: string | undefined): string | null {
  const v = (value ?? "").trim();
  if (!v) return null;
  if (/^\d{4}-\d{2}-\d{2}/.test(v)) return v.slice(0, 10);
  const m = v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) {
    const [, first, second, y] = m;
    // Day first (Indonesian style), unless the second number can't be a month (e.g. 12/31/2026).
    const [day, month] = Number(second) > 12 ? [second, first] : [first, second];
    return `${y}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
}

const FIGMA_IMAGE_HOST = "figma-alpha-api.s3.us-west-2.amazonaws.com";

// A Figma frame link (figma.com/design/<file>/...?node-id=1-2) → PNG of that frame.
// Needs FIGMA_TOKEN (a Figma personal access token with file read access) in the environment.
async function figmaFrameImage(link: string): Promise<string | null> {
  const m = link.match(/figma\.com\/(?:design|file)\/([\w-]+)\/[^?]*\?(?:[^#]*&)?node-id=([\d]+[-:][\d]+)/);
  const token = process.env.FIGMA_TOKEN;
  if (!m || !token) return null;
  const [, fileKey, rawNode] = m;
  const nodeId = rawNode.replace("-", ":");
  try {
    const res = await fetch(
      `https://api.figma.com/v1/images/${fileKey}?ids=${encodeURIComponent(nodeId)}&format=png&scale=2`,
      { headers: { "X-Figma-Token": token }, next: { revalidate: CONTENT_REVALIDATE_SECONDS } },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { images?: Record<string, string | null> };
    const url = data.images?.[nodeId];
    return url && new URL(url).hostname === FIGMA_IMAGE_HOST ? url : null;
  } catch {
    return null;
  }
}

// Like toImageUrl, and also accepts a Figma frame link.
export async function resolveImageUrl(value: string | undefined): Promise<string | null> {
  const v = orNull(value);
  if (v && /figma\.com\/(design|file)\//.test(v)) return figmaFrameImage(v);
  return toImageUrl(v ?? undefined);
}

// Google Drive share links become a direct image URL; other hosts must be allowed.
export function toImageUrl(value: string | undefined): string | null {
  const v = orNull(value);
  if (!v) return null;
  if (v.startsWith("/")) return v;
  const drive = v.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]+)/);
  if (drive) return `https://lh3.googleusercontent.com/d/${drive[1]}=w1600`;
  try {
    const url = new URL(v);
    return url.protocol === "https:" && ALLOWED_IMAGE_HOSTS.includes(url.hostname) ? v : null;
  } catch {
    return null;
  }
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Plain text from a cell → paragraphs. Blank lines separate paragraphs.
export function textToHtml(text: string | undefined): string {
  return (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

// "Title: description" per line → items.
export function parseItems(text: string | undefined): { title: string; description: string }[] {
  return (text ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const i = line.indexOf(":");
      return i === -1
        ? { title: line, description: "" }
        : { title: line.slice(0, i).trim(), description: line.slice(i + 1).trim() };
    });
}
