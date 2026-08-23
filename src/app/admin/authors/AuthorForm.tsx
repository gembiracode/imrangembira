type Props = {
  action: (formData: FormData) => void;
  defaultValues?: { name?: string };
  errorMessage?: string;
};

export default function AuthorForm({ action, defaultValues, errorMessage }: Props) {
  return (
    <form action={action} className="flex flex-col gap-6">
      {errorMessage && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{errorMessage}</div>}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium text-neutral-700">
          Nama Penulis
        </label>
        <input
          id="name"
          name="name"
          required
          defaultValue={defaultValues?.name}
          className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
        />
      </div>

      <button type="submit" className="self-start rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
        Simpan
      </button>
    </form>
  );
}