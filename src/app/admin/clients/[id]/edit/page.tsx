import { notFound } from "next/navigation";
import { createClient } from "@/app/lib/supabase/server";
import ClientForm from "../../ClientForm";
import { updateClientEntry } from "../../actions";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
};

export default async function EditClientPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { error } = await searchParams;

  const supabase = await createClient();
  const { data: client } = await supabase
    .from("clients")
    .select("*")
    .eq("id", id)
    .single();

  if (!client) {
    notFound();
  }

  const updateWithId = updateClientEntry.bind(null, id);

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-medium text-black">Edit Client</h1>
      <div className="mt-8">
        <ClientForm action={updateWithId} defaultValues={client} errorMessage={error} />
      </div>
    </div>
  );
}