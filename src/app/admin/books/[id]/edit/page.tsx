import { notFound } from "next/navigation";
import { createClient } from "@/app/lib/supabase/server";
import BookForm from "../../BookForm";
import { updateBook } from "../../actions";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
};

export default async function EditBookPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { error } = await searchParams;

  const supabase = await createClient();

  const [{ data: book }, { data: authors }] = await Promise.all([
    supabase.from("books").select("*").eq("id", id).single(),
    supabase.from("authors").select("id, name").order("name", { ascending: true }),
  ]);

  if (!book) notFound();

  const updateWithId = updateBook.bind(null, id);

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-medium text-black">Edit Buku</h1>
      <div className="mt-8">
        <BookForm action={updateWithId} authors={authors ?? []} defaultValues={book} errorMessage={error} />
      </div>
    </div>
  );
}