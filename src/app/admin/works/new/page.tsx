import { createClient } from "@/app/lib/supabase/server";
import WorkForm from "../WorkForm";
import { createWork } from "../actions";

type Props = { searchParams: Promise<{ error?: string }> };

export default async function NewWorkPage({ searchParams }: Props) {
  const { error } = await searchParams;
  const supabase = await createClient();
  const { data: clients } = await supabase.from("clients").select("id, name").order("name", { ascending: true });

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-medium text-black">Work Baru</h1>
      <div className="mt-8">
        <WorkForm action={createWork} clients={clients ?? []} errorMessage={error} />
      </div>
    </div>
  );
}