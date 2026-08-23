import { notFound } from "next/navigation";
import { createClient } from "@/app/lib/supabase/server";
import AuthorForm from "../../AuthorForm";
import { updateAuthor } from "../../actions";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
};

export default async function EditAuthorPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { error } = await searchParams;

  const supabase = await createClient();
  const { data: author } = await supabase.from("authors").select("*").eq("id", id).single();

  if (!author) notFound();

  const updateWithId = updateAuthor.bind(null, id);

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-medium text-black">Edit Penulis</h1>
      <div className="mt-8">
        <AuthorForm action={updateWithId} defaultValues={author} errorMessage={error} />
      </div>
    </div>
  );
}