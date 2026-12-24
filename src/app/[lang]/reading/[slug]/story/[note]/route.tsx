import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { getBookBySlug, formatReadingPosition } from "@/app/lib/reading";
import { getBookColors } from "@/app/lib/book-color";
import { hasLocale } from "@/app/i18n";

// Story image (1080×1920) for one reading note: /reading/<book>/story/<n>.
// <n> is the note's number in the sheet (1 = first note of that book).

const WIDTH = 1080;
const HEIGHT = 1920;
const SITE = "imrangembira.vercel.app";
const GREEN = "#B8FF82";

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

// Bigger text for short notes, smaller for long ones, so every note fits the story.
function textSize(length: number): number {
  if (length <= 220) return 54;
  if (length <= 380) return 46;
  if (length <= 560) return 40;
  if (length <= 780) return 35;
  return 31;
}

function clip(text: string, max = 1100): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

// Cover as a small embedded JPEG, so the image never depends on a slow remote fetch.
async function coverData(url: string | null): Promise<string | null> {
  if (!url || !/^https?:\/\//.test(url)) return null;
  try {
    const res = await fetch(url, { next: { revalidate: 86400 } });
    if (!res.ok) return null;
    const jpeg = await sharp(Buffer.from(await res.arrayBuffer()))
      .resize(600, 900, { fit: "cover" })
      .jpeg({ quality: 85 })
      .toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch {
    return null;
  }
}

// Site logo, recolored to match the text on the book color.
async function logoData(color: string): Promise<string> {
  const svg = await readFile(join(process.cwd(), "public/images/main-logo.svg"), "utf8");
  return `data:image/svg+xml;base64,${Buffer.from(svg.replaceAll("#0004FF", color)).toString("base64")}`;
}

export async function GET(_req: Request, ctx: RouteContext<"/[lang]/reading/[slug]/story/[note]">) {
  const { lang, slug, note: n } = await ctx.params;
  if (!hasLocale(lang)) return new Response("Not found", { status: 404 });

  const book = await getBookBySlug(slug, lang);
  const note = book?.reading_notes.find((x) => x.id === `note-${slug}-${n}`);
  if (!book || !note) return new Response("Not found", { status: 404 });

  const colors = await getBookColors(book.cover_image_url, book.bg_color);
  const background = colors.background.startsWith("#") ? colors.background : GREEN;
  const [cover, logo, inter400, inter500, playfair] = await Promise.all([
    coverData(book.cover_image_url),
    logoData(colors.text),
    font("inter-latin-400-normal.woff"),
    font("inter-latin-500-normal.woff"),
    font("playfair-display-latin-400-normal.woff"),
  ]);

  const text = clip(note.content.trim());
  const size = textSize(text.length);
  const position = formatReadingPosition(note, lang);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background,
          color: colors.text,
          fontFamily: "Inter",
          // Instagram covers roughly the top and bottom 220px with its own buttons.
          padding: "200px 96px 230px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={156} height={64} alt="" />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 44 }}>
            {cover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={cover}
                width={240}
                height={360}
                alt=""
                style={{ borderRadius: 14, boxShadow: "0 24px 60px rgba(0,0,0,0.35)" }}
              />
            )}
            <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingBottom: 8 }}>
              <div style={{ fontSize: 50, fontWeight: 500, lineHeight: 1.15 }}>{book.title}</div>
              {book.author?.name && (
                <div style={{ fontSize: 32, marginTop: 16, color: colors.muted }}>{book.author.name}</div>
              )}
              {position && (
                <div style={{ fontSize: 28, marginTop: 28, color: colors.muted }}>{position}</div>
              )}
            </div>
          </div>

          <div
            style={{
              marginTop: 72,
              fontFamily: "Playfair",
              fontSize: size,
              lineHeight: 1.42,
              whiteSpace: "pre-wrap",
            }}
          >
            {text}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 30, color: colors.muted }}>{SITE}</div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        { name: "Inter", data: inter400, weight: 400, style: "normal" },
        { name: "Inter", data: inter500, weight: 500, style: "normal" },
        { name: "Playfair", data: playfair, weight: 400, style: "normal" },
      ],
      headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    },
  );
}
