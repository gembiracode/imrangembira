import { notFound } from "next/navigation";
import { createClient } from "@/app/lib/supabase/server";
import PostForm from "../../PostForm";
import { updatePost } from "../../actions";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
};

export default async function EditPostPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { error } = await searchParams;

  const supabase = await createClient();
  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();

  if (!post) {
    notFound();
  }

  const updatePostWithId = updatePost.bind(null, id);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-medium text-black">Edit Post</h1>
      <div className="mt-8">
        <PostForm
          action={updatePostWithId}
          defaultValues={post}
          errorMessage={error}
        />
      </div>
    </div>
  );
}