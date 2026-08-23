import { notFound } from "next/navigation";
import { createClient } from "@/app/lib/supabase/server";
import WorkForm from "../../WorkForm";
import { updateWork } from "../../actions";
import type { Work } from "@/app/lib/works";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
};

export default async function EditWorkPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { error } = await searchParams;

  const supabase = await createClient();
  const [{ data: work }, { data: clients }] = await Promise.all([
    supabase.from("works").select("*").eq("id", id).single(),
    supabase.from("clients").select("id, name").order("name", { ascending: true }),
  ]);

  if (!work) notFound();

  const updateWithId = updateWork.bind(null, id);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-medium text-black">Edit Work</h1>
      <div className="mt-8">
        <WorkForm action={updateWithId} clients={clients ?? []} defaultValues={work as Work} errorMessage={error} />
      </div>
    </div>
  );
}