"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/app/lib/supabase/server";
import { slugifyBook } from "@/app/lib/reading";

export async function createBook(formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  let author_id = formData.get("author_id") as string;
  const authorNameNew = formData.get("author_name_new") as string;
  const cover_image_url = formData.get("cover_image_url") as string;
  const isFinished = formData.get("is_finished") === "on";

  if (author_id === "__new__" && authorNameNew) {
    const { data: newAuthor, error: authorError } = await supabase
      .from("authors")
      .insert({ name: authorNameNew })
      .select("id")
      .single();

    if (authorError) {
      redirect(`/admin/books/new?error=${encodeURIComponent(authorError.message)}`);
    }

    author_id = newAuthor.id;
  }

  const { error } = await supabase.from("books").insert({
    title,
    slug: slugifyBook(title),
    author_id: author_id || null,
    cover_image_url: cover_image_url || null,
    finished_at: isFinished ? new Date().toISOString() : null,
  });

  if (error) {
    redirect(`/admin/books/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/books");
  revalidatePath("/admin/authors");
  revalidatePath("/");
  revalidatePath("/reading");
  redirect("/admin/books");
}

export async function updateBook(bookId: string, formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  let author_id = formData.get("author_id") as string;
  const authorNameNew = formData.get("author_name_new") as string;
  const cover_image_url = formData.get("cover_image_url") as string;
  const isFinished = formData.get("is_finished") === "on";

  if (author_id === "__new__" && authorNameNew) {
    const { data: newAuthor, error: authorError } = await supabase
      .from("authors")
      .insert({ name: authorNameNew })
      .select("id")
      .single();

    if (authorError) {
      redirect(`/admin/books/${bookId}/edit?error=${encodeURIComponent(authorError.message)}`);
    }

    author_id = newAuthor.id;
  }

  const { data: existing } = await supabase.from("books").select("finished_at").eq("id", bookId).single();

  const { error } = await supabase
    .from("books")
    .update({
      title,
      author_id: author_id || null,
      cover_image_url: cover_image_url || null,
      finished_at: isFinished ? existing?.finished_at ?? new Date().toISOString() : null,
    })
    .eq("id", bookId);

  if (error) {
    redirect(`/admin/books/${bookId}/edit?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/books");
  revalidatePath("/admin/authors");
  revalidatePath("/");
  revalidatePath("/reading");
  redirect("/admin/books");
}

export async function deleteBook(bookId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("books").delete().eq("id", bookId);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/books");
  revalidatePath("/");
  revalidatePath("/reading");
}

export async function createReadingNote(formData: FormData) {
  const supabase = await createClient();

  const book_id = formData.get("book_id") as string;
  const content = formData.get("content") as string;
  const page_number = Number(formData.get("page_number"));
  const chapter = formData.get("chapter") as string;

  const { error } = await supabase.from("reading_notes").insert({
    book_id,
    content,
    page_number: page_number || 1,
    chapter: chapter || null,
  });

  if (error) {
    redirect(`/admin/books/notes/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/books");
  revalidatePath(`/admin/books/${book_id}`);
  revalidatePath("/");
  revalidatePath("/reading");
  redirect(`/admin/books/${book_id}`);
}

export async function updateReadingNote(noteId: string, formData: FormData) {
  const supabase = await createClient();

  const book_id = formData.get("book_id") as string;
  const content = formData.get("content") as string;
  const page_number = Number(formData.get("page_number"));
  const chapter = formData.get("chapter") as string;

  const { error } = await supabase
    .from("reading_notes")
    .update({
      content,
      page_number: page_number || 1,
      chapter: chapter || null,
    })
    .eq("id", noteId);

  if (error) {
    redirect(`/admin/books/notes/${noteId}/edit?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/books");
  revalidatePath(`/admin/books/${book_id}`);
  revalidatePath("/");
  revalidatePath("/reading");
  redirect(`/admin/books/${book_id}`);
}

export async function deleteReadingNote(noteId: string) {
  const supabase = await createClient();

  const { data: note } = await supabase.from("reading_notes").select("book_id").eq("id", noteId).single();

  const { error } = await supabase.from("reading_notes").delete().eq("id", noteId);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/books");
  if (note?.book_id) revalidatePath(`/admin/books/${note.book_id}`);
  revalidatePath("/");
  revalidatePath("/reading");
}