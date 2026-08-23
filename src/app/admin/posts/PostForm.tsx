"use client";

import { useState } from "react";
import PostEditor from "./PostEditor";

const CATEGORIES = ["Lingkungan", "Design", "Lifestyle"];

type Props = {
  action: (formData: FormData) => void;
  defaultValues?: {
    title?: string;
    excerpt?: string;
    content?: string;
    category?: string;
    image_url?: string;
    image_credit_name?: string;
    image_credit_url?: string;
  };
  errorMessage?: string;
};

export default function PostForm({ action, defaultValues, errorMessage }: Props) {
  const [title, setTitle] = useState(defaultValues?.title ?? "");
  const [imageUrl, setImageUrl] = useState(defaultValues?.image_url ?? "");
  const [creditName, setCreditName] = useState(defaultValues?.image_credit_name ?? "");
  const [creditUrl, setCreditUrl] = useState(defaultValues?.image_credit_url ?? "");

  const [unsplashLink, setUnsplashLink] = useState("");
  const [isFetching, setIsFetching] = useState(false);
  const [fetchError, setFetchError] = useState("");

  async function handleFetchUnsplash() {
    if (!unsplashLink) return;

    setFetchError("");
    setIsFetching(true);

    try {
      const res = await fetch(`/api/unsplash?url=${encodeURIComponent(unsplashLink)}`);
      const data = await res.json();

      if (!res.ok) {
        setFetchError(data.error ?? "Gagal mengambil data dari Unsplash");
        return;
      }

      setImageUrl(data.image_url);
      setCreditName(data.credit_name);
      setCreditUrl(data.credit_url);
    } catch {
      setFetchError("Gagal terhubung ke Unsplash");
    } finally {
      setIsFetching(false);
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
        <label htmlFor="title" className="text-sm font-medium text-neutral-700">
          Judul
        </label>
        <input
          id="title"
          name="title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="excerpt" className="text-sm font-medium text-neutral-700">
          Excerpt (ringkasan singkat)
        </label>
        <textarea
          id="excerpt"
          name="excerpt"
          required
          rows={3}
          defaultValue={defaultValues?.excerpt}
          className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="category" className="text-sm font-medium text-neutral-700">
          Kategori
        </label>
        <select
          id="category"
          name="category"
          defaultValue={defaultValues?.category ?? CATEGORIES[0]}
          className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Ambil gambar + kredit otomatis dari Unsplash */}
      <div className="flex flex-col gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
        <label htmlFor="unsplash_link" className="text-sm font-medium text-neutral-700">
          Link Halaman Foto Unsplash
        </label>
        <div className="flex gap-2">
          <input
            id="unsplash_link"
            placeholder="https://unsplash.com/photos/..."
            value={unsplashLink}
            onChange={(e) => setUnsplashLink(e.target.value)}
            className="flex-1 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-black"
          />
          <button
            type="button"
            onClick={handleFetchUnsplash}
            disabled={isFetching || !unsplashLink}
            className="shrink-0 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            {isFetching ? "Mengambil..." : "Ambil Otomatis"}
          </button>
        </div>
        <p className="text-xs text-neutral-500">
          Paste link halaman foto (contoh: unsplash.com/photos/judul-foto-xxxxx), lalu klik tombol —
          gambar dan kredit di bawah akan otomatis terisi.
        </p>
        {fetchError && <p className="text-xs text-red-600">{fetchError}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="image_url" className="text-sm font-medium text-neutral-700">
          URL Gambar
        </label>
        <input
          id="image_url"
          name="image_url"
          placeholder="https://images.unsplash.com/photo-xxxxxxx"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
        />
        <p className="text-xs text-neutral-500">
          Terisi otomatis kalau pakai "Ambil Otomatis" di atas — atau bisa diisi/diubah manual.
        </p>

        {imageUrl && (
          <div className="relative mt-1 h-32 w-full overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt="Preview"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="image_credit_name" className="text-sm font-medium text-neutral-700">
            Nama Fotografer
          </label>
          <input
            id="image_credit_name"
            name="image_credit_name"
            placeholder="John Doe"
            value={creditName}
            onChange={(e) => setCreditName(e.target.value)}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="image_credit_url" className="text-sm font-medium text-neutral-700">
            Link Profil Unsplash
          </label>
          <input
            id="image_credit_url"
            name="image_credit_url"
            placeholder="https://unsplash.com/@johndoe"
            value={creditUrl}
            onChange={(e) => setCreditUrl(e.target.value)}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
          />
        </div>
      </div>
      <p className="-mt-4 text-xs text-neutral-500">
        Terisi otomatis dari Unsplash. Kosongkan kalau gambar bukan dari Unsplash.
      </p>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-neutral-700">Konten</label>
        <PostEditor name="content" initialContent={defaultValues?.content} />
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