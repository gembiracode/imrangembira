"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/app/lib/supabase/server";
import { slugify } from "@/app/lib/posts";

export async function createPost(formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const category = formData.get("category") as string;
  const image_url = formData.get("image_url") as string;
  const image_credit_name = formData.get("image_credit_name") as string;
  const image_credit_url = formData.get("image_credit_url") as string;

  const { error } = await supabase.from("posts").insert({
  title,
  slug: slugify(title),
  excerpt,
  content,
  category,
  image_url: image_url || null,
  image_credit_name: image_credit_name || null,
  image_credit_url: image_credit_url || null,
});

  if (error) {
    redirect(`/admin/posts/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/posts");
  revalidatePath("/writing");
  redirect("/admin/posts");
}

export async function updatePost(postId: string, formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const category = formData.get("category") as string;
  const image_url = formData.get("image_url") as string;
  const image_credit_name = formData.get("image_credit_name") as string;
  const image_credit_url = formData.get("image_credit_url") as string;

  const { error } = await supabase
    .from("posts")
    .update({
      title,
      excerpt,
      content,
      category,
      image_url: image_url || null,
      image_credit_name: image_credit_name || null,
      image_credit_url: image_credit_url || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", postId);

  if (error) {
    redirect(`/admin/posts/${postId}/edit?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/posts");
  revalidatePath("/writing");
  redirect("/admin/posts");
}

export async function deletePost(postId: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("posts").delete().eq("id", postId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/posts");
  revalidatePath("/writing");
}
