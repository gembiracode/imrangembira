import type { Lang } from "@/app/i18n";

// Rate card content (prices in Rupiah). Edit here to change packages or prices.
export type PricingCard = {
  name: string;
  headline: string;
  sub: string;
  price: string;
  features: string[];
  note: string;
  featured?: boolean;
};
export type PricingGroup = { id: "student" | "umkm" | "kol"; label: string; cards: PricingCard[]; footnote?: string };

type PricingContent = {
  title: string;
  intro: [string, string];
  tabsLabel: string;
  unit: string;
  recommended: string;
  choose: string;
  defaultGroup: PricingGroup["id"];
  groups: PricingGroup[];
  extrasTitle: string;
  extras: [string, string][];
  termsTitle: string;
  terms: string[];
  ctaTitle: string;
  ctaBody: string;
  ctaWhatsapp: string;
  ctaEmail: string;
  // WhatsApp messages: {package} and {group} are filled in per card.
  waPackage: string;
  waGeneral: string;
};

const id: PricingContent = {
  title: "Pilih paket website yang pas",
  intro: ["Dikerjakan langsung oleh", ", dari desain, coding, sampai online."],
  tabsLabel: "Jenis klien",
  unit: "sekali bayar",
  recommended: "Rekomendasi",
  choose: "Pilih paket ini",
  defaultGroup: "umkm",
  groups: [
    {
      id: "student",
      label: "Mahasiswa",
      footnote: "Tidak menerima pembuatan skripsi atau tugas yang dikumpulkan sebagai karya sendiri. Untuk itu tersedia sesi pendampingan.",
      cards: [
        { name: "Web portofolio", headline: "Siap melamar kerja", sub: "Tampilkan dirimu dalam satu link.", price: "300–600 rb",
          features: ["1 halaman, responsif", "Foto, bio, dan skill", "Link ke CV dan media sosial", "SEO dasar", "Revisi 2x"], note: "Domain ditanggung klien." },
        { name: "Landing page acara", featured: true, headline: "Acara lebih ramai", sub: "Untuk acara kampus dan organisasi.", price: "500 rb – 1 jt",
          features: ["1 halaman acara", "Form pendaftaran ke Google Sheet", "Jadwal dan lokasi di Google Maps", "Tombol WhatsApp panitia", "Revisi 2x"], note: "Domain ditanggung klien." },
        { name: "Prototype lomba", headline: "Siap dipresentasikan", sub: "Untuk lomba dan ide startup.", price: "750 rb – 1,5 jt",
          features: ["Prototype HTML 5–8 layar", "Bisa diklik di HP dan laptop", "Desain UI siap presentasi", "Link untuk dibagikan ke juri", "Revisi 2x"], note: "Bukan untuk tugas akhir atau skripsi." },
      ],
    },
    {
      id: "umkm",
      label: "UMKM",
      cards: [
        { name: "Landing page usaha", headline: "Mudah ditemukan", sub: "Satu halaman untuk dikenal pelanggan baru.", price: "750 rb – 1,5 jt",
          features: ["1 halaman, responsif", "Tombol chat WhatsApp", "Google Maps dan jam buka", "SEO dasar agar muncul di Google", "Revisi 2x"], note: "Domain ditanggung klien." },
        { name: "Company profile", featured: true, headline: "Terlihat profesional", sub: "Website lengkap yang isinya bisa kamu ubah sendiri.", price: "1,5–3 jt",
          features: ["3–5 halaman", "Isi diubah sendiri lewat Google Sheet", "Galeri atau portofolio", "Form kontak", "SEO dasar", "Revisi 2x"], note: "Domain ditanggung klien." },
        { name: "Katalog produk", headline: "Jualan lebih rapi", sub: "Pelanggan lihat produk, lalu pesan lewat WhatsApp.", price: "2–4 jt",
          features: ["Daftar produk dan harga", "Kategori dan pencarian", "Pesan WhatsApp berisi nama produk", "Update produk lewat Google Sheet", "Revisi 2x"], note: "Belum termasuk pembayaran online." },
        { name: "Sistem sederhana", headline: "Kerja jadi tercatat", sub: "Aplikasi kecil untuk operasional harian.", price: "3–7 jt",
          features: ["Login admin dan staf", "Database", "Pilih 1: kasir, stok, booking, atau absensi", "Laporan dan ekspor Excel", "Revisi 2x"], note: "Database gratis bisa berhenti saat jarang dipakai; versi berbayar dijelaskan di awal." },
      ],
    },
    {
      id: "kol",
      label: "Influencer & KOL",
      cards: [
        { name: "Link-in-bio", headline: "Satu link untuk semua", sub: "Pengganti link-in-bio dengan gaya sendiri.", price: "400–800 rb",
          features: ["Semua link dalam 1 halaman", "Warna dan gaya sesuai personal brand", "Pakai domain sendiri", "Revisi 2x"], note: "Domain ditanggung klien." },
        { name: "Media kit online", featured: true, headline: "Dilirik brand", sub: "Media kit yang bisa dikirim lewat satu link.", price: "1,5–3 jt",
          features: ["Profil dan foto", "Followers dan engagement per platform", "Data audiens", "Brand partner dan contoh konten", "Tarif kerja sama", "Form booking", "Angka diupdate lewat Google Sheet"], note: "Angka diambil dari insight akun klien." },
        { name: "Personal brand website", headline: "Rumah digital lengkap", sub: "Untuk kreator yang serius membangun nama.", price: "3–6 jt",
          features: ["Semua isi media kit", "Galeri konten", "Portofolio kampanye", "Blog atau newsletter", "SEO untuk nama kamu"], note: "Domain ditanggung klien." },
      ],
    },
  ],
  extrasTitle: "Tambahan",
  extras: [
    ["Halaman tambahan", "Rp 150–250 rb"],
    ["Revisi di luar jatah", "Rp 100 rb"],
    ["Setup domain (di luar harga domain)", "Rp 150 rb"],
    ["Media kit versi PDF", "Rp 150–300 rb"],
    ["Perawatan / update bulanan", "Rp 100–300 rb"],
  ],
  termsTitle: "Ketentuan",
  terms: [
    "DP 50% di awal, pelunasan saat serah terima. Di bawah Rp 1 jt: bayar penuh di awal.",
    "Revisi 2x per paket. Di luar lingkup paket dihitung sebagai tambahan.",
    "Domain, hosting, dan layanan berbayar lain ditanggung klien.",
    "Hosting dan database gratis punya batasan; dijelaskan sebelum mulai.",
    "Garansi perbaikan bug 14 hari setelah serah terima.",
  ],
  ctaTitle: "Belum yakin paket mana yang cocok? Ceritakan dulu kebutuhanmu.",
  ctaBody: "Konsultasi lewat chat, gratis. Harga final menyesuaikan lingkup pekerjaan.",
  ctaWhatsapp: "Chat WhatsApp",
  ctaEmail: "Kirim email",
  waPackage: "Halo Imran, saya tertarik dengan paket {package} ({group}). Boleh diskusi dulu?",
  waGeneral: "Halo Imran, saya mau konsultasi soal website.",
};

const en: PricingContent = {
  title: "Pick the website package that fits",
  intro: ["Built by", " himself, from design and code to going live."],
  tabsLabel: "Client type",
  unit: "one-time",
  recommended: "Recommended",
  choose: "Choose this package",
  defaultGroup: "umkm",
  groups: [
    {
      id: "student",
      label: "Students",
      footnote: "I don't build theses or assignments to be submitted as your own work. Mentoring sessions are available for that.",
      cards: [
        { name: "Portfolio site", headline: "Ready to apply for jobs", sub: "Show who you are in one link.", price: "300K–600K",
          features: ["1 page, responsive", "Photo, bio and skills", "Links to your CV and socials", "Basic SEO", "2 revisions"], note: "Domain paid by the client." },
        { name: "Event landing page", featured: true, headline: "Fill up your event", sub: "For campus events and organizations.", price: "500K–1M",
          features: ["1 event page", "Registration form to Google Sheets", "Schedule and location on Google Maps", "WhatsApp button for the committee", "2 revisions"], note: "Domain paid by the client." },
        { name: "Competition prototype", headline: "Ready to pitch", sub: "For competitions and startup ideas.", price: "750K–1.5M",
          features: ["HTML prototype, 5–8 screens", "Clickable on phone and laptop", "UI design ready to present", "Shareable link for judges", "2 revisions"], note: "Not for final projects or theses." },
      ],
    },
    {
      id: "umkm",
      label: "Small business",
      cards: [
        { name: "Business landing page", headline: "Easy to find", sub: "One page that introduces you to new customers.", price: "750K–1.5M",
          features: ["1 page, responsive", "WhatsApp chat button", "Google Maps and opening hours", "Basic SEO to show up on Google", "2 revisions"], note: "Domain paid by the client." },
        { name: "Company profile", featured: true, headline: "Look professional", sub: "A complete website you can update yourself.", price: "1.5M–3M",
          features: ["3–5 pages", "Update content yourself in Google Sheets", "Gallery or portfolio", "Contact form", "Basic SEO", "2 revisions"], note: "Domain paid by the client." },
        { name: "Product catalog", headline: "Sell more neatly", sub: "Customers browse products, then order on WhatsApp.", price: "2M–4M",
          features: ["Product list with prices", "Categories and search", "WhatsApp message with the product name", "Update products in Google Sheets", "2 revisions"], note: "Online payment not included." },
        { name: "Simple system", headline: "Keep work on record", sub: "A small app for daily operations.", price: "3M–7M",
          features: ["Admin and staff login", "Database", "Pick 1: cashier, stock, booking or attendance", "Reports and Excel export", "2 revisions"], note: "A free database can pause when rarely used; paid options are explained up front." },
      ],
    },
    {
      id: "kol",
      label: "Influencers & KOLs",
      cards: [
        { name: "Link-in-bio", headline: "One link for everything", sub: "A link-in-bio page in your own style.", price: "400K–800K",
          features: ["All your links on 1 page", "Colors and style that match your brand", "Your own domain", "2 revisions"], note: "Domain paid by the client." },
        { name: "Online media kit", featured: true, headline: "Get noticed by brands", sub: "A media kit you can send as one link.", price: "1.5M–3M",
          features: ["Profile and photos", "Followers and engagement per platform", "Audience data", "Brand partners and sample content", "Collaboration rates", "Booking form", "Numbers updated in Google Sheets"], note: "Numbers come from the client's account insights." },
        { name: "Personal brand website", headline: "A complete digital home", sub: "For creators serious about building a name.", price: "3M–6M",
          features: ["Everything in the media kit", "Content gallery", "Campaign portfolio", "Blog or newsletter", "SEO for your name"], note: "Domain paid by the client." },
      ],
    },
  ],
  extrasTitle: "Add-ons",
  extras: [
    ["Extra page", "Rp 150K–250K"],
    ["Extra revision", "Rp 100K"],
    ["Domain setup (domain price not included)", "Rp 150K"],
    ["Media kit as PDF", "Rp 150K–300K"],
    ["Monthly care / updates", "Rp 100K–300K"],
  ],
  termsTitle: "Terms",
  terms: [
    "50% down payment, the rest on handover. Under Rp 1M: paid in full up front.",
    "2 revisions per package. Anything outside the package is charged as an add-on.",
    "Domain, hosting and other paid services are paid by the client.",
    "Free hosting and databases have limits; explained before we start.",
    "14-day bug-fix guarantee after handover.",
  ],
  ctaTitle: "Not sure which package fits? Tell me what you need.",
  ctaBody: "Free consultation over chat. The final price depends on the scope.",
  ctaWhatsapp: "Chat on WhatsApp",
  ctaEmail: "Send an email",
  waPackage: "Hi Imran, I'm interested in the {package} package ({group}). Can we talk first?",
  waGeneral: "Hi Imran, I'd like to ask about a website.",
};

export const pricingContent: Record<Lang, PricingContent> = { en, id };
