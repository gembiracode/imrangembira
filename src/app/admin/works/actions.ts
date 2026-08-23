"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/app/lib/supabase/server";
import { slugify } from "@/app/lib/posts";

function parseJsonField<T>(formData: FormData, key: string, fallback: T): T {
  const raw = formData.get(key) as string;
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function createWork(formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const content = formData.get("content") as string;
  const category = formData.get("category") as string;
  const project_year = formData.get("project_year") as string;
  const bg_color = formData.get("bg_color") as string;
  const cover_image_url = formData.get("cover_image_url") as string;
  const hero_image_url = formData.get("hero_image_url") as string;
  const client_id = formData.get("client_id") as string;
  const objective = formData.get("objective") as string;

  const challenges = parseJsonField(formData, "challenges", []);
  const solutions = parseJsonField(formData, "solutions", []);
  const timeline = parseJsonField(formData, "timeline", []);
  const gallery_urls = parseJsonField(formData, "gallery_urls", []);

  const { error } = await supabase.from("works").insert({
    title,
    slug: slugify(title),
    description,
    content,
    category,
    project_year,
    bg_color: bg_color || "#111827",
    cover_image_url: cover_image_url || null,
    hero_image_url: hero_image_url || null,
    client_id: client_id || null,
    objective: objective || null,
    challenges,
    solutions,
    timeline,
    gallery_urls,
  });

  if (error) {
    redirect(`/admin/works/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/works");
  revalidatePath("/");
  revalidatePath("/works");
  redirect("/admin/works");
}

export async function updateWork(workId: string, formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const content = formData.get("content") as string;
  const category = formData.get("category") as string;
  const project_year = formData.get("project_year") as string;
  const bg_color = formData.get("bg_color") as string;
  const cover_image_url = formData.get("cover_image_url") as string;
  const hero_image_url = formData.get("hero_image_url") as string;
  const client_id = formData.get("client_id") as string;
  const objective = formData.get("objective") as string;

  const challenges = parseJsonField(formData, "challenges", []);
  const solutions = parseJsonField(formData, "solutions", []);
  const timeline = parseJsonField(formData, "timeline", []);
  const gallery_urls = parseJsonField(formData, "gallery_urls", []);

  const { error } = await supabase
    .from("works")
    .update({
      title,
      description,
      content,
      category,
      project_year,
      bg_color: bg_color || "#111827",
      cover_image_url: cover_image_url || null,
      hero_image_url: hero_image_url || null,
      client_id: client_id || null,
      objective: objective || null,
      challenges,
      solutions,
      timeline,
      gallery_urls,
      updated_at: new Date().toISOString(),
    })
    .eq("id", workId);

  if (error) {
    redirect(`/admin/works/${workId}/edit?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/works");
  revalidatePath("/");
  revalidatePath("/works");
  redirect("/admin/works");
}

export async function deleteWork(workId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("works").delete().eq("id", workId);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/works");
  revalidatePath("/");
  revalidatePath("/works");
}