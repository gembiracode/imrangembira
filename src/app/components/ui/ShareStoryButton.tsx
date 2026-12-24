"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

type Props = { imageUrl: string; fileName: string; label: string };

// On phones: opens the share sheet with the story image (Instagram, WhatsApp, ...).
// Elsewhere: downloads the image.
export default function ShareStoryButton({ imageUrl, fileName, label }: Props) {
  const [busy, setBusy] = useState(false);

  async function share() {
    setBusy(true);
    try {
      const res = await fetch(imageUrl);
      if (!res.ok) throw new Error(String(res.status));
      const blob = await res.blob();
      const file = new File([blob], fileName, { type: "image/png" });

      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] });
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fileName;
        a.click();
        URL.revokeObjectURL(url);
      }
    } catch (err) {
      // Closing the share sheet is not an error; anything else falls back to opening the image.
      if (!(err instanceof DOMException && err.name === "AbortError")) window.open(imageUrl, "_blank");
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      disabled={busy}
      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink disabled:opacity-60"
    >
      <Share2 size={16} strokeWidth={1.75} className={busy ? "animate-pulse" : ""} />
      {label}
    </button>
  );
}
