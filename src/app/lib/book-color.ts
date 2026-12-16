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

// Same hue as the cover, but clearly darker, so the cover still stands out on top of it.
function darken(r: number, g: number, b: number): [number, number, number] {
  const [h, sat, l] = rgbToHsl(r, g, b);
  return hslToRgb(h, Math.min(sat, 0.75), Math.min(l * 0.55, 0.3));
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  if (s === 0) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue = (t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return [hue(h + 1 / 3) * 255, hue(h) * 255, hue(h - 1 / 3) * 255];
}

function parseHex(hex: string): [number, number, number] | null {
  const m = hex.trim().match(/^#?([0-9a-f]{6})$/i);
  if (!m) return null;
  const v = parseInt(m[1], 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

// Background for a book's page header: the `bg_color` from the sheet if set (used as is),
// otherwise a darker shade of the cover's dominant color. Falls back to the site's green.
export async function getBookColors(coverUrl: string | null, override?: string | null): Promise<BookColors> {
  const manual = override ? parseHex(override) : null;
  if (manual) return colorsFor(...manual);
  if (!coverUrl || !/^https?:\/\//.test(coverUrl)) return FALLBACK;
  try {
    const res = await fetch(coverUrl, { next: { revalidate: 86400 } });
    if (!res.ok) return FALLBACK;
    const buffer = Buffer.from(await res.arrayBuffer());
    const { dominant } = await sharp(buffer).resize(64, 64, { fit: "inside" }).stats();
    return colorsFor(...darken(dominant.r, dominant.g, dominant.b));
  } catch {
    return FALLBACK;
  }
}
