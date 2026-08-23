"use client";

import { useState } from "react";
import { createClient } from "@/app/lib/supabase/client";
import { X } from "lucide-react";

type Props = {
  name: string;
  initialUrls?: string[];
};

export default function GalleryUploader({ name, initialUrls = [] }: Props) {
  const [urls, setUrls] = useState<string[]>(initialUrls);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    setError("");
    setIsUploading(true);

    try {
      const supabase = createClient();
      const uploaded: string[] = [];

      for (const file of files) {
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
        const { error: uploadErr } = await supabase.storage.from("images").upload(fileName, file);

        if (uploadErr) {
          setError(`Gagal upload ${file.name}: ${uploadErr.message}`);
          continue;
        }

        const { data } = supabase.storage.from("images").getPublicUrl(fileName);
        uploaded.push(data.publicUrl);
      }

      setUrls((prev) => [...prev, ...uploaded]);
    } finally {
      setIsUploading(false);
    }
  }

  function removeUrl(index: number) {
    setUrls(urls.filter((_, i) => i !== index));
  }

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-neutral-700">Galeri Gambar</label>

      <label className="w-fit cursor-pointer rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50">
        {isUploading ? "Mengupload..." : "Tambah Gambar"}
        <input type="file" accept="image/*" multiple onChange={handleUpload} disabled={isUploading} className="hidden" />
      </label>
      {error && <p className="text-xs text-red-600">{error}</p>}

      {urls.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {urls.map((url, i) => (
            <div key={i} className="relative h-28 w-20 overflow-hidden rounded-lg border border-neutral-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => removeUrl(i)}
                className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-white"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      <input type="hidden" name={name} value={JSON.stringify(urls)} />
    </div>
  );
}