"use client";

import { useState } from "react";
import { createClient } from "@/app/lib/supabase/client";

type Props = {
  action: (formData: FormData) => void;
  defaultValues?: {
    name?: string;
    logo_url?: string;
    bg_color?: string;
    website_url?: string;
  };
  errorMessage?: string;
};

export default function ClientForm({ action, defaultValues, errorMessage }: Props) {
  const [logoUrl, setLogoUrl] = useState(defaultValues?.logo_url ?? "");
  const [bgColor, setBgColor] = useState(defaultValues?.bg_color ?? "#FFFFFF");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError("");
    setIsUploading(true);

    try {
      const supabase = createClient();
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;

      const { error } = await supabase.storage.from("images").upload(fileName, file);

      if (error) {
        setUploadError(`Gagal upload: ${error.message}`);
        return;
      }

      const { data } = supabase.storage.from("images").getPublicUrl(fileName);
      setLogoUrl(data.publicUrl);
    } catch {
      setUploadError("Gagal upload gambar");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <form action={action} className="flex flex-col gap-6">
      {errorMessage && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
          {errorMessage}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium text-neutral-700">
          Nama Client
        </label>
        <input
          id="name"
          name="name"
          required
          defaultValue={defaultValues?.name}
          className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-neutral-700">Logo</label>

        <label className="w-fit cursor-pointer rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50">
          {isUploading ? "Mengupload..." : logoUrl ? "Ganti Logo" : "Pilih File"}
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            disabled={isUploading}
            className="hidden"
          />
        </label>

        {uploadError && <p className="text-xs text-red-600">{uploadError}</p>}

        {/* Tetap ikut ter-submit ke form, cuma tidak ditampilkan sebagai input teks */}
        <input type="hidden" id="logo_url" name="logo_url" value={logoUrl} required />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="bg_color" className="text-sm font-medium text-neutral-700">
          Warna Background
        </label>
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            className="h-10 w-14 cursor-pointer rounded-lg border border-neutral-300"
          />
          <input
            id="bg_color"
            name="bg_color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            className="flex-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
          />
        </div>
      </div>

      {logoUrl && (
        <div
          className="flex h-28 items-center justify-center rounded-xl border border-neutral-200"
          style={{ background: bgColor }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoUrl}
            alt="Preview logo"
            className="h-14 max-w-[70%] object-contain"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="website_url" className="text-sm font-medium text-neutral-700">
          Website Client (opsional)
        </label>
        <input
          id="website_url"
          name="website_url"
          placeholder="https://client.com"
          defaultValue={defaultValues?.website_url}
          className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
        />
      </div>

      <button
        type="submit"
        className="mt-2 self-start rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
      >
        Simpan
      </button>
    </form>
  );
}