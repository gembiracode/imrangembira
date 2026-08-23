import { NextResponse } from "next/server";
import { createClient } from "@/app/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("books")
    .select("id, title, author:authors(name)")
    .order("title", { ascending: true });

  const books = (data ?? []).map((b) => ({
    id: b.id,
    title: b.title,
    author_name: (b.author as unknown as { name: string } | null)?.name ?? null,
  }));

  return NextResponse.json({ books });
}