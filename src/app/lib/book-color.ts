import sharp from "sharp";

export type BookColors = { background: string; text: string; muted: string };

const FALLBACK: BookColors = { background: "var(--color-accent-green)", text: "#000000", muted: "#404040" };

const toHex = (n: number) => Math.round(n).toString(16).padStart(2, "0");

function colorsFor(r: number, g: number, b: number): BookColors {
  // Relative luminance: dark covers get white text, light covers get black text.
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const luminance = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const dark = luminance < 0.4;
  return {
    background: `#${toHex(r)}${toHex(g)}${toHex(b)}`,
    text: dark ? "#FFFFFF" : "#000000",
    muted: dark ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.7)",
  };
}

function parseHex(hex: string): [number, number, number] | null {
  const m = hex.trim().match(/^#?([0-9a-f]{6})$/i);
  if (!m) return null;
  const v = parseInt(m[1], 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

// Background for a book's page header: the `bg_color` from the sheet if set,
// otherwise the dominant color of its cover. Falls back to the site's green.
export async function getBookColors(coverUrl: string | null, override?: string | null): Promise<BookColors> {
  const manual = override ? parseHex(override) : null;
  if (manual) return colorsFor(...manual);
  if (!coverUrl || !/^https?:\/\//.test(coverUrl)) return FALLBACK;
  try {
    const res = await fetch(coverUrl, { next: { revalidate: 86400 } });
    if (!res.ok) return FALLBACK;
    const buffer = Buffer.from(await res.arrayBuffer());
    const { dominant } = await sharp(buffer).resize(64, 64, { fit: "inside" }).stats();
    return colorsFor(dominant.r, dominant.g, dominant.b);
  } catch {
    return FALLBACK;
  }
}
