export type Heading = { id: string; text: string };

// Tambahkan id ke setiap <h2> di HTML konten, sekaligus kumpulkan daftarnya untuk Table of Contents
export function processContent(html: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = [];
  const usedIds = new Set<string>();

  const processedHtml = html.replace(/<h2>(.*?)<\/h2>/gi, (_match, inner) => {
    const text = inner.replace(/<[^>]+>/g, "").trim();
    const baseId = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

    let uniqueId = baseId || "bagian";
    let counter = 2;
    while (usedIds.has(uniqueId)) {
      uniqueId = `${baseId}-${counter}`;
      counter++;
    }
    usedIds.add(uniqueId);

    headings.push({ id: uniqueId, text });
    return `<h2 id="${uniqueId}">${inner}</h2>`;
  });

  return { html: processedHtml, headings };
}

export function estimateReadingTime(html: string): number {
  const text = html.replace(/<[^>]+>/g, " ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(Math.ceil(words / 200), 1);
}

export function formatIndonesianDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 11) return "Pagi";
  if (hour < 15) return "Siang";
  if (hour < 18) return "Sore";
  return "Malam";
}