"use client";

import { useState } from "react";
import { createClient } from "@/app/lib/supabase/client";

type AuthorOption = { id: string; name: string };

type OpenLibraryResult = {
  title: string;
  author: string;
  year: number | null;
  cover_url: string;
};

type Props = {
  action: (formData: FormData) => void;
  authors: AuthorOption[];
  defaultValues?: {
    title?: string;
    author_id?: string;
    cover_image_url?: string;
    finished_at?: string | null;
  };
  errorMessage?: string;
};

const NEW_AUTHOR_VALUE = "__new__";

export default function BookForm({ action, authors, defaultValues, errorMessage }: Props) {
  const [title, setTitle] = useState(defaultValues?.title ?? "");
  const [authorId, setAuthorId] = useState(defaultValues?.author_id ?? "");
  const [newAuthorName, setNewAuthorName] = useState("");
  const [coverUrl, setCoverUrl] = useState(defaultValues?.cover_image_url ?? "");

  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [results, setResults] = useState<OpenLibraryResult[]>([]);

  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  async function handleSearchOpenLibrary() {
    if (!title) return;

    setSearchError("");
    setIsSearching(true);
    setResults([]);

    try {
      const res = await fetch(`/api/openlibrary?q=${encodeURIComponent(title)}`);
      const data = await res.json();

      if (!res.ok) {
        setSearchError(data.error ?? "Gagal mencari di Open Library");
        return;
      }

      if (data.results.length === 0) {
        setSearchError("Tidak ada hasil dengan cover ditemukan.");
      }

      setResults(data.results);
    } catch {
      setSearchError("Gagal terhubung ke Open Library");
    } finally {
      setIsSearching(false);
    }
  }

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
      setCoverUrl(data.publicUrl);
    } catch {
      setUploadError("Gagal upload gambar");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <form action={action} className="flex flex-col gap-6">
      {errorMessage && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{errorMessage}</div>}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="title" className="text-sm font-medium text-neutral-700">
          Judul Buku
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
        <label htmlFor="author_id" className="text-sm font-medium text-neutral-700">
          Penulis
        </label>
        <select
          id="author_id"
          name="author_id"
          value={authorId}
          onChange={(e) => setAuthorId(e.target.value)}
          className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
        >
          <option value="">Tanpa penulis</option>
          {authors.map((author) => (
            <option key={author.id} value={author.id}>
              {author.name}
            </option>
          ))}
          <option value={NEW_AUTHOR_VALUE}>+ Tambah penulis baru...</option>
        </select>

        {authorId === NEW_AUTHOR_VALUE && (
          <input
            name="author_name_new"
            required
            placeholder="Nama penulis baru"
            value={newAuthorName}
            onChange={(e) => setNewAuthorName(e.target.value)}
            className="mt-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
          />
        )}
      </div>

      {/* Cover: cari dari Open Library */}
      <div className="flex flex-col gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
        <label className="text-sm font-medium text-neutral-700">Cari Cover di Open Library</label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleSearchOpenLibrary}
            disabled={isSearching || !title}
            className="shrink-0 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            {isSearching ? "Mencari..." : `Cari "${title || "..."}"`}
          </button>
        </div>
        {searchError && <p className="text-xs text-red-600">{searchError}</p>}

        {results.length > 0 && (
          <div className="mt-2 grid grid-cols-4 gap-3 sm:grid-cols-6">
            {results.map((result, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCoverUrl(result.cover_url)}
                className={`flex flex-col gap-1 rounded-lg border p-1.5 text-left transition-colors ${
                  coverUrl === result.cover_url ? "border-black bg-white" : "border-transparent hover:bg-white"
                }`}
                title={`${result.title} — ${result.author}${result.year ? ` (${result.year})` : ""}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={result.cover_url} alt={result.title} className="h-24 w-full rounded object-cover" />
                <p className="line-clamp-1 text-[10px] text-neutral-500">{result.author}</p>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-neutral-700">Atau Upload Cover Sendiri</label>
        <label className="w-fit cursor-pointer rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50">
          {isUploading ? "Mengupload..." : "Pilih File"}
          <input type="file" accept="image/*" onChange={handleFileUpload} disabled={isUploading} className="hidden" />
        </label>
        {uploadError && <p className="text-xs text-red-600">{uploadError}</p>}
        <input type="hidden" name="cover_image_url" value={coverUrl} />
      </div>

      {coverUrl && (
        <div className="relative h-40 w-28 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverUrl}
            alt="Preview"
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      )}

      <label className="flex items-center gap-2 text-sm text-neutral-700">
        <input
          type="checkbox"
          name="is_finished"
          defaultChecked={!!defaultValues?.finished_at}
          className="h-4 w-4 rounded border-neutral-300"
        />
        Sudah selesai dibaca
      </label>

      <button type="submit" className="mt-2 self-start rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
        Simpan
      </button>
    </form>
  );
}