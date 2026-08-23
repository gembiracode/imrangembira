"use client";

import { useState } from "react";
import PostEditor from "@/app/admin/posts/PostEditor";
import RepeatableTextPairEditor from "./RepeatableTextPairEditor";
import TimelineEditor from "./TimelineEditor";
import GalleryUploader from "./GalleryUploader";
import { createClient } from "@/app/lib/supabase/client";
import type { ChallengeItem, SolutionItem, TimelinePhase, Work } from "@/app/lib/works";

const CATEGORIES = ["Product Design", "Exhibition", "Branding", "Web Design", "UI/UX", "Mobile App"];

type ClientOption = { id: string; name: string };

type Props = {
  action: (formData: FormData) => void;
  clients: ClientOption[];
  defaultValues?: Partial<Work>;
  errorMessage?: string;
};

export default function WorkForm({ action, clients, defaultValues, errorMessage }: Props) {
  const [title, setTitle] = useState(defaultValues?.title ?? "");
  const [description, setDescription] = useState(defaultValues?.description ?? "");
  const [coverUrl, setCoverUrl] = useState(defaultValues?.cover_image_url ?? "");
  const [heroUrl, setHeroUrl] = useState(defaultValues?.hero_image_url ?? "");
  const [bgColor, setBgColor] = useState(defaultValues?.bg_color ?? "#111827");
  const [isUploadingCover, setIsUploadingCover] = useState(false);
  const [isUploadingHero, setIsUploadingHero] = useState(false);

  async function uploadImage(file: File, setUrl: (url: string) => void, setLoading: (v: boolean) => void) {
    setLoading(true);
    try {
      const supabase = createClient();
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
      const { error } = await supabase.storage.from("images").upload(fileName, file);
      if (error) return;
      const { data } = supabase.storage.from("images").getPublicUrl(fileName);
      setUrl(data.publicUrl);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form action={action} className="flex flex-col gap-6">
      {errorMessage && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{errorMessage}</div>}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="title" className="text-sm font-medium text-neutral-700">Judul Project</label>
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
        <label htmlFor="description" className="text-sm font-medium text-neutral-700">Deskripsi Singkat</label>
        <textarea
          id="description"
          name="description"
          required
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="client_id" className="text-sm font-medium text-neutral-700">Client</label>
          <select
            id="client_id"
            name="client_id"
            defaultValue={defaultValues?.client_id ?? ""}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
          >
            <option value="">Tanpa client</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>{client.name}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="category" className="text-sm font-medium text-neutral-700">Kategori</label>
          <select
            id="category"
            name="category"
            defaultValue={defaultValues?.category ?? CATEGORIES[0]}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="project_year" className="text-sm font-medium text-neutral-700">Tahun</label>
          <input
            id="project_year"
            name="project_year"
            placeholder="2026"
            defaultValue={defaultValues?.project_year}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="bg_color" className="text-sm font-medium text-neutral-700">Warna Card</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-10 w-12 cursor-pointer rounded-lg border border-neutral-300"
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
      </div>

      {/* Cover — untuk card di listing */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-neutral-700">Gambar Cover (untuk card listing)</label>
        <label className="w-fit cursor-pointer rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50">
          {isUploadingCover ? "Mengupload..." : "Pilih File"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            disabled={isUploadingCover}
            onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], setCoverUrl, setIsUploadingCover)}
          />
        </label>
        <input type="hidden" name="cover_image_url" value={coverUrl} />
        {coverUrl && (
          <div className="relative h-32 w-24 overflow-hidden rounded-lg border border-neutral-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={coverUrl} alt="" className="h-full w-full object-cover" />
          </div>
        )}
      </div>

      {/* Hero — untuk background halaman detail */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-neutral-700">Gambar Hero (background halaman detail)</label>
        <label className="w-fit cursor-pointer rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50">
          {isUploadingHero ? "Mengupload..." : "Pilih File"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            disabled={isUploadingHero}
            onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], setHeroUrl, setIsUploadingHero)}
          />
        </label>
        <input type="hidden" name="hero_image_url" value={heroUrl} />
        {heroUrl && (
          <div className="relative h-32 w-full overflow-hidden rounded-lg border border-neutral-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroUrl} alt="" className="h-full w-full object-cover" />
          </div>
        )}
      </div>

      <GalleryUploader name="gallery_urls" initialUrls={defaultValues?.gallery_urls ?? []} />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-neutral-700">Konten Overview (rich text)</label>
        <PostEditor name="content" initialContent={defaultValues?.content} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="objective" className="text-sm font-medium text-neutral-700">Objective</label>
        <textarea
          id="objective"
          name="objective"
          rows={4}
          defaultValue={defaultValues?.objective ?? ""}
          className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
        />
      </div>

      <RepeatableTextPairEditor
        name="challenges"
        label="The Challenge"
        initialItems={(defaultValues?.challenges as ChallengeItem[]) ?? []}
      />

      <RepeatableTextPairEditor
        name="solutions"
        label="The Solution"
        initialItems={(defaultValues?.solutions as SolutionItem[]) ?? []}
      />

      <TimelineEditor name="timeline" initialItems={(defaultValues?.timeline as TimelinePhase[]) ?? []} />

      <button type="submit" className="mt-2 self-start rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
        Simpan
      </button>
    </form>
  );
}