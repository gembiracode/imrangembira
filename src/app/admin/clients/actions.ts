"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/app/lib/supabase/server";

export async function createClientEntry(formData: FormData) {
  const supabase = await createClient();

  const name = formData.get("name") as string;
  const logo_url = formData.get("logo_url") as string;
  const bg_color = formData.get("bg_color") as string;
  const website_url = formData.get("website_url") as string;

  const { error } = await supabase.from("clients").insert({
    name,
    logo_url,
    bg_color: bg_color || "#FFFFFF",
    website_url: website_url || null,
  });

  if (error) {
    redirect(`/admin/clients/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/clients");
  revalidatePath("/");
  redirect("/admin/clients");
}

export async function updateClientEntry(clientId: string, formData: FormData) {
  const supabase = await createClient();

  const name = formData.get("name") as string;
  const logo_url = formData.get("logo_url") as string;
  const bg_color = formData.get("bg_color") as string;
  const website_url = formData.get("website_url") as string;

  const { error } = await supabase
    .from("clients")
    .update({
      name,
      logo_url,
      bg_color: bg_color || "#FFFFFF",
      website_url: website_url || null,
    })
    .eq("id", clientId);

  if (error) {
    redirect(`/admin/clients/${clientId}/edit?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/clients");
  revalidatePath("/");
  redirect("/admin/clients");
}

export async function deleteClientEntry(clientId: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("clients").delete().eq("id", clientId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/clients");
  revalidatePath("/");
}

export type BulkClientRow = {
  name: string;
  logo_url: string;
  bg_color: string;
  website_url: string | null;
};

export async function bulkCreateClients(rows: BulkClientRow[]) {
  const supabase = await createClient();

  const { error, count } = await supabase
  .from("clients")
  .insert(
    rows.map((row) => ({
      name: row.name,
      logo_url: row.logo_url,
      bg_color: row.bg_color || "#FFFFFF",
      website_url: row.website_url || null,
    })),
    { count: "exact" }
  );

  if (error) {
    return { success: false, message: error.message, inserted: 0 };
  }

  revalidatePath("/admin/clients");
  revalidatePath("/");

  return { success: true, message: "Berhasil", inserted: count ?? rows.length };
}