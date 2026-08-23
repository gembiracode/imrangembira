import AuthorForm from "../AuthorForm";
import { createAuthor } from "../actions";

type Props = { searchParams: Promise<{ error?: string }> };

export default async function NewAuthorPage({ searchParams }: Props) {
  const { error } = await searchParams;
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-medium text-black">Penulis Baru</h1>
      <div className="mt-8">
        <AuthorForm action={createAuthor} errorMessage={error} />
      </div>
    </div>
  );
}