import PostForm from "../PostForm";
import { createPost } from "../actions";

type Props = {
  searchParams: Promise<{ error?: string }>;
};

export default async function NewPostPage({ searchParams }: Props) {
  const { error } = await searchParams;

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-medium text-black">Post Baru</h1>
      <div className="mt-8">
        <PostForm action={createPost} errorMessage={error} />
      </div>
    </div>
  );
}