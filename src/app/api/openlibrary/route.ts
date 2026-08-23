import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q");

  if (!q) {
    return NextResponse.json({ error: "Query kosong" }, { status: 400 });
  }

  const res = await fetch(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&fields=title,author_name,cover_i,first_publish_year&limit=8`
  );

  if (!res.ok) {
    return NextResponse.json({ error: "Gagal mengambil data dari Open Library" }, { status: 502 });
  }

  const data = await res.json();

  const results = (data.docs ?? [])
    .filter((doc: { cover_i?: number }) => doc.cover_i)
    .map((doc: { title: string; author_name?: string[]; first_publish_year?: number; cover_i: number }) => ({
      title: doc.title,
      author: doc.author_name?.[0] ?? "Tidak diketahui",
      year: doc.first_publish_year ?? null,
      cover_url: `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`,
    }));

  return NextResponse.json({ results });
}