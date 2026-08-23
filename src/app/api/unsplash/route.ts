import { NextRequest, NextResponse } from "next/server";

function extractUnsplashId(input: string): string | null {
  const trimmed = input.trim();

  // Kalau yang di-paste sudah berupa ID langsung (tanpa URL)
  if (/^[a-zA-Z0-9_-]{6,15}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    if (!url.hostname.includes("unsplash.com")) {
      return null;
    }

    // Ambil segmen terakhir path, apapun formatnya:
    // /photos/judul-xxxxx, /id/foto/judul-xxxxx, dll
    const segments = url.pathname.split("/").filter(Boolean);
    const lastSegment = segments[segments.length - 1] ?? "";

    // ID Unsplash selalu di bagian paling akhir setelah "-" terakhir
    const parts = lastSegment.split("-");
    const id = parts[parts.length - 1];

    // Validasi kasar: ID Unsplash biasanya 11 karakter alfanumerik + underscore/dash
    return id && id.length >= 6 ? id : null;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const input = request.nextUrl.searchParams.get("url");

  if (!input) {
    return NextResponse.json({ error: "Link tidak boleh kosong" }, { status: 400 });
  }

  const id = extractUnsplashId(input);
  if (!id) {
    return NextResponse.json(
      { error: "Link Unsplash tidak dikenali. Pastikan format: unsplash.com/photos/..." },
      { status: 400 }
    );
  }

  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    return NextResponse.json(
      { error: "UNSPLASH_ACCESS_KEY belum diset di server" },
      { status: 500 }
    );
  }

  const res = await fetch(`https://api.unsplash.com/photos/${id}`, {
    headers: { Authorization: `Client-ID ${accessKey}` },
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: "Foto tidak ditemukan di Unsplash. Cek kembali link-nya." },
      { status: 404 }
    );
  }

  const data = await res.json();

  // Wajib menurut ketentuan Unsplash API: trigger event "download" saat foto dipakai
  if (data.links?.download_location) {
    fetch(data.links.download_location, {
      headers: { Authorization: `Client-ID ${accessKey}` },
    }).catch(() => {});
  }

  return NextResponse.json({
    image_url: data.urls.regular as string,
    credit_name: data.user.name as string,
    credit_url: `${data.user.links.html}?utm_source=imran_gembira&utm_medium=referral`,
  });
}