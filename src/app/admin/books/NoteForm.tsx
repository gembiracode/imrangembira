type Props = {
  action: (formData: FormData) => void;
  bookId: string;
  defaultValues?: {
    page_number?: number;
    chapter?: string | null;
    content?: string;
  };
  errorMessage?: string;
  submitLabel?: string;
};

export default function NoteForm({ action, bookId, defaultValues, errorMessage, submitLabel = "Simpan Catatan" }: Props) {
  return (
    <form action={action} className="flex flex-col gap-4">
      {errorMessage && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{errorMessage}</div>}

      <input type="hidden" name="book_id" value={bookId} />

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="page_number" className="text-sm font-medium text-neutral-700">
            Halaman
          </label>
          <input
            id="page_number"
            name="page_number"
            type="number"
            min={1}
            required
            defaultValue={defaultValues?.page_number}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="chapter" className="text-sm font-medium text-neutral-700">
            Bab (opsional)
          </label>
          <input
            id="chapter"
            name="chapter"
            placeholder="4"
            defaultValue={defaultValues?.chapter ?? ""}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="content" className="text-sm font-medium text-neutral-700">
          Catatan
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={6}
          placeholder="Tulis apa yang kamu pikirkan tentang bagian yang baru dibaca..."
          defaultValue={defaultValues?.content}
          className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
        />
      </div>

      <button type="submit" className="self-start rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
        {submitLabel}
      </button>
    </form>
  );
}