import { createClient } from "@/app/lib/supabase/server";
import BookForm from "../BookForm";
import { createBook } from "../actions";

type Props = { searchParams: Promise<{ error?: string }> };

export default async function NewBookPage({ searchParams }: Props) {
  const { error } = await searchParams;

  const supabase = await createClient();
  const { data: authors } = await supabase.from("authors").select("id, name").order("name", { ascending: true });

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-medium text-black">Buku Baru</h1>
      <div className="mt-8">
        <BookForm action={createBook} authors={authors ?? []} errorMessage={error} />
      </div>
    </div>
  );
}