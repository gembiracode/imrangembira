import ClientForm from "../ClientForm";
import { createClientEntry } from "../actions";

type Props = {
  searchParams: Promise<{ error?: string }>;
};

export default async function NewClientPage({ searchParams }: Props) {
  const { error } = await searchParams;

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-medium text-black">Client Baru</h1>
      <div className="mt-8">
        <ClientForm action={createClientEntry} errorMessage={error} />
      </div>
    </div>
  );
}