import BulkUploadForm from "./BulkUploadForm";

export default function BulkUploadClientsPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-medium text-black">Bulk Upload Client</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Upload file Excel berisi banyak client sekaligus.
      </p>

      <div className="mt-8">
        <BulkUploadForm />
      </div>
    </div>
  );
}