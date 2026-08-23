"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/app/lib/supabase/server";

export async function createAuthor(formData: FormData) {
  const supabase = await createClient();
  const name = formData.get("name") as string;

  const { error } = await supabase.from("authors").insert({ name });

  if (error) {
    redirect(`/admin/authors/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/authors");
  redirect("/admin/authors");
}

export async function updateAuthor(authorId: string, formData: FormData) {
  const supabase = await createClient();
  const name = formData.get("name") as string;

  const { error } = await supabase.from("authors").update({ name }).eq("id", authorId);

  if (error) {
    redirect(`/admin/authors/${authorId}/edit?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/authors");
  redirect("/admin/authors");
}

export async function deleteAuthor(authorId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("authors").delete().eq("id", authorId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/authors");
}