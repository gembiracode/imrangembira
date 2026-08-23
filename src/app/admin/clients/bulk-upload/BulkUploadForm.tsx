"use client";

import { useState, useTransition } from "react";
import * as XLSX from "xlsx";
import { Download, Upload, Images } from "lucide-react";
import { createClient } from "@/app/lib/supabase/client";
import { bulkCreateClients, type BulkClientRow } from "../actions";

type ParsedRow = {
  rowIndex: number;
  name: string;
  logo_filename: string;
  bg_color: string;
  website_url: string | null;
  error?: string;
};

function downloadTemplate() {
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet([
    ["name", "logo_filename", "bg_color", "website_url"],
    ["Contoh Client", "logo-contoh.png", "#FFF8E9", "https://example.com"],
  ]);
  XLSX.utils.book_append_sheet(wb, ws, "Clients");
  XLSX.writeFile(wb, "template-client.xlsx");
}

function isValidHex(value: string) {
  return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value);
}

export default function BulkUploadForm() {
  const [excelFileName, setExcelFileName] = useState("");
  const [rows, setRows] = useState<ParsedRow[]>([]);
  const [parseError, setParseError] = useState("");

  const [imageFiles, setImageFiles] = useState<File[]>([]);

  const [isPending, startTransition] = useTransition();
  const [progressText, setProgressText] = useState("");
  const [result, setResult] = useState<{ success: boolean; message: string; inserted: number } | null>(null);

  function handleExcelChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setExcelFileName(file.name);
    setParseError("");
    setResult(null);

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = evt.target?.result;
        const wb = XLSX.read(data, { type: "binary" });
        const sheet = wb.Sheets[wb.SheetNames[0]];
        const json = XLSX.utils.sheet_to_json<Record<string, string>>(sheet, { defval: "" });

        if (json.length === 0) {
          setParseError("File Excel kosong atau format tidak dikenali.");
          setRows([]);
          return;
        }

        const parsed: ParsedRow[] = json.map((raw, i) => ({
          rowIndex: i + 2,
          name: String(raw.name ?? "").trim(),
          logo_filename: String(raw.logo_filename ?? "").trim(),
          bg_color: String(raw.bg_color ?? "#FFFFFF").trim(),
          website_url: String(raw.website_url ?? "").trim() || null,
        }));

        setRows(parsed);
      } catch {
        setParseError("Gagal membaca file Excel. Pastikan formatnya .xlsx atau .csv.");
        setRows([]);
      }
    };
    reader.readAsBinaryString(file);
  }

  function handleImagesChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    setImageFiles(files);
    setResult(null);
  }

  // Cocokkan tiap baris Excel dengan file gambar berdasarkan nama (case-insensitive)
  const fileMap = new Map(imageFiles.map((f) => [f.name.toLowerCase(), f]));

  const validatedRows: ParsedRow[] = rows.map((row) => {
    if (!row.name) return { ...row, error: "Nama kosong" };
    if (!row.logo_filename) return { ...row, error: "logo_filename kosong" };
    if (!isValidHex(row.bg_color)) return { ...row, error: "Warna tidak valid (harus #RRGGBB)" };
    if (!fileMap.has(row.logo_filename.toLowerCase())) {
      return { ...row, error: `File "${row.logo_filename}" tidak ditemukan di gambar yang diupload` };
    }
    return { ...row, bg_color: row.bg_color, error: undefined };
  });

  const validRows = validatedRows.filter((r) => !r.error);
  const invalidRows = validatedRows.filter((r) => r.error);

  function handleSubmit() {
    if (validRows.length === 0) return;

    startTransition(async () => {
      const supabase = createClient();
      const finalRows: BulkClientRow[] = [];

      for (let i = 0; i < validRows.length; i++) {
        const row = validRows[i];
        setProgressText(`Mengupload gambar ${i + 1}/${validRows.length}: ${row.logo_filename}`);

        const file = fileMap.get(row.logo_filename.toLowerCase())!;
        const fileExt = file.name.split(".").pop();
        const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;

        const { error: uploadErr } = await supabase.storage
          .from("images")
          .upload(uniqueName, file);

        if (uploadErr) {
          setResult({ success: false, message: `Gagal upload ${row.logo_filename}: ${uploadErr.message}`, inserted: 0 });
          setProgressText("");
          return;
        }

        const { data } = supabase.storage.from("images").getPublicUrl(uniqueName);

        finalRows.push({
          name: row.name,
          logo_url: data.publicUrl,
          bg_color: row.bg_color,
          website_url: row.website_url,
        });
      }

      setProgressText("Menyimpan data client...");
      const res = await bulkCreateClients(finalRows);
      setResult(res);
      setProgressText("");

      if (res.success) {
        setRows([]);
        setImageFiles([]);
        setExcelFileName("");
      }
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <button
        type="button"
        onClick={downloadTemplate}
        className="flex w-fit items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
      >
        <Download size={16} />
        Download Template Excel
      </button>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-neutral-700">1. Upload Excel</label>
        <label className="flex w-fit cursor-pointer items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50">
          <Upload size={16} />
          {excelFileName || "Pilih File Excel (.xlsx)"}
          <input type="file" accept=".xlsx,.xls,.csv" onChange={handleExcelChange} className="hidden" />
        </label>
        <p className="text-xs text-neutral-500">
          Kolom wajib: <code className="rounded bg-neutral-100 px-1">name</code>,{" "}
          <code className="rounded bg-neutral-100 px-1">logo_filename</code> (nama file gambar, persis),{" "}
          <code className="rounded bg-neutral-100 px-1">bg_color</code> (#RRGGBB),{" "}
          <code className="rounded bg-neutral-100 px-1">website_url</code> (opsional).
        </p>
      </div>

      {parseError && <p className="text-sm text-red-600">{parseError}</p>}

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-neutral-700">2. Upload Semua Gambar Logo</label>
        <label className="flex w-fit cursor-pointer items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50">
          <Images size={16} />
          {imageFiles.length > 0 ? `${imageFiles.length} gambar dipilih` : "Pilih Banyak Gambar"}
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImagesChange}
            className="hidden"
          />
        </label>
        <p className="text-xs text-neutral-500">
          Pilih semua file logo sekaligus (bisa select banyak file di dialog upload). Nama file harus sama persis dengan kolom <code className="rounded bg-neutral-100 px-1">logo_filename</code> di Excel.
        </p>
      </div>

      {rows.length > 0 && (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-neutral-600">
            {validRows.length} baris siap diupload
            {invalidRows.length > 0 && `, ${invalidRows.length} baris bermasalah (akan dilewati)`}.
          </p>

          <div className="max-h-80 overflow-y-auto rounded-lg border border-neutral-200">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-neutral-50 text-xs uppercase text-neutral-500">
                <tr>
                  <th className="px-3 py-2">Baris</th>
                  <th className="px-3 py-2">Nama</th>
                  <th className="px-3 py-2">File Logo</th>
                  <th className="px-3 py-2">Warna</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {validatedRows.map((row) => (
                  <tr key={row.rowIndex} className={row.error ? "bg-red-50" : ""}>
                    <td className="px-3 py-2 text-neutral-400">{row.rowIndex}</td>
                    <td className="px-3 py-2">{row.name || "—"}</td>
                    <td className="px-3 py-2 text-neutral-500">{row.logo_filename || "—"}</td>
                    <td className="px-3 py-2">
                      <span
                        className="inline-block h-4 w-4 rounded-full border border-neutral-200 align-middle"
                        style={{ background: isValidHex(row.bg_color) ? row.bg_color : "#FFFFFF" }}
                      />
                    </td>
                    <td className="px-3 py-2">
                      {row.error ? (
                        <span className="text-red-600">{row.error}</span>
                      ) : (
                        <span className="text-green-600">Siap</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isPending || validRows.length === 0}
            className="w-fit rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            {isPending ? progressText || "Memproses..." : `Upload ${validRows.length} Client`}
          </button>
        </div>
      )}

      {result && (
        <div
          className={`rounded-lg px-4 py-3 text-sm ${
            result.success ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
          }`}
        >
          {result.success
            ? `Berhasil menambahkan ${result.inserted} client.`
            : `Gagal: ${result.message}`}
        </div>
      )}
    </div>
  );
}