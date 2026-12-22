import type { Lang } from "@/app/i18n";

// Rate card content (prices in Rupiah). Edit here to change packages or prices.
export type PricingCard = {
  name: string;
  headline: string;
  sub: string;
  // null = no fixed price: the card shows the "contact" label instead.
  price: string | null;
  // Overrides the default unit ("one-time"), e.g. "per hour".
  unit?: string;
  features: string[];
  note: string;
  featured?: boolean;
};
export type PricingGroup = { id: "personal" | "business" | "agency"; label: string; cards: PricingCard[]; footnote?: string };

type PricingContent = {
  title: string;
  intro: [string, string];
  tabsLabel: string;
  unit: string;
  recommended: string;
  choose: string;
  contactPrice: string;
  contactCta: string;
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
  title: "Pilih paket yang pas",
  intro: ["Dikerjakan langsung oleh", ", dari desain, coding, sampai online. Untuk perorangan, usaha, dan agensi."],
  tabsLabel: "Jenis klien",
  unit: "sekali bayar",
  recommended: "Rekomendasi",
  choose: "Pilih paket ini",
  contactPrice: "Hubungi kami",
  contactCta: "Konsultasi dulu",
  defaultGroup: "personal",
  groups: [
    {
      id: "personal",
      label: "Personal",
      cards: [
        { name: "Awareness Personal Web", headline: "Mudah ditemukan", sub: "Satu halaman supaya orang kenal kamu dan tahu cara menghubungi.", price: "300–600 rb",
          features: ["1 halaman, responsif", "Profil singkat dan foto", "Semua link media sosial", "Tombol kontak", "SEO untuk nama kamu", "Revisi 2x"], note: "Domain ditanggung klien." },
        { name: "Personal Web Branding", featured: true, headline: "Bangun nama kamu", sub: "Untuk profesional, kreator, dan KOL yang ingin dilirik klien atau brand.", price: "1,5–3 jt",
          features: ["Beberapa halaman", "Portofolio atau galeri konten", "Media kit dan tarif kerja sama", "Blog atau newsletter", "Angka dan isi diupdate lewat Google Sheet", "Revisi 2x"], note: "Domain ditanggung klien." },
        { name: "Student Starter", headline: "Siap lamar kerja", sub: "Personal website pertama untuk mahasiswa dan fresh graduate.", price: "250–500 rb",
          features: ["1 halaman, responsif", "Foto, bio, dan skill", "Portofolio atau pengalaman", "Link ke CV dan LinkedIn", "Revisi 2x"], note: "Domain ditanggung klien." },
      ],
    },
    {
      id: "business",
      label: "Small Business",
      cards: [
        { name: "Standard", headline: "Landing page usaha", sub: "Satu halaman untuk dikenal pelanggan baru.", price: "750 rb – 1,5 jt",
          features: ["1 halaman, responsif", "Tombol chat WhatsApp", "Google Maps dan jam buka", "SEO dasar agar muncul di Google", "Revisi 2x"], note: "Domain ditanggung klien." },
        { name: "End-to-end Starter", featured: true, headline: "Dari desain sampai online", sub: "Website usaha beberapa halaman yang isinya bisa kamu ubah sendiri.", price: "1,5–3 jt",
          features: ["3–5 halaman", "Desain UI dan coding", "Isi diubah sendiri lewat Google Sheet", "Form kontak", "SEO dasar", "Dipasang sampai online", "Revisi 2x"], note: "Belum termasuk domain dan backend." },
        { name: "SaaS", headline: "Produk digital berlangganan", sub: "Aplikasi web dengan akun pengguna dan sistem yang lebih besar.", price: null,
          features: ["Diskusi kebutuhan dan alur", "Desain UI/UX", "Frontend dan backend", "Dikerjakan bertahap"], note: "Harga menyesuaikan lingkup setelah konsultasi." },
      ],
    },
    {
      id: "agency",
      label: "Digital Agency",
      cards: [
        { name: "Proposal Phase", headline: "Bantu menang pitching", sub: "Visual cepat untuk proposal ke klien agensi.", price: "300–700 rb", unit: "per pitch",
          features: ["Mockup 1–3 layar utama", "Atau 1 prototype HTML sederhana", "Selesai 1–2 hari", "Revisi 1x"], note: "Layar tambahan dihitung terpisah." },
        { name: "UX Audit", featured: true, headline: "Temukan yang bikin user bingung", sub: "Review produk yang sudah berjalan, lengkap dengan rekomendasi.", price: "3–8 jt", unit: "per produk",
          features: ["Review alur utama", "Masalah usability per layar", "Kondisi khusus yang terlewat", "Rekomendasi perbaikan", "Laporan siap dibagikan ke tim"], note: "Harga tergantung jumlah alur yang direview." },
        { name: "Consultant", headline: "Tambahan tenaga desain", sub: "Bantuan desain dan design engineering saat tim sedang penuh.", price: "200–350 rb", unit: "per jam",
          features: ["UI/UX dan design system", "Prototype dan frontend", "Review desain tim", "Bisa per jam atau kontrak bulanan"], note: "Minimal jam kerja disepakati di awal." },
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
    "Jumlah revisi sesuai paket. Di luar lingkup paket dihitung sebagai tambahan.",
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
  title: "Pick the package that fits",
  intro: ["Built by", " himself, from design and code to going live. For individuals, businesses and agencies."],
  tabsLabel: "Client type",
  unit: "one-time",
  recommended: "Recommended",
  choose: "Choose this package",
  contactPrice: "Contact us",
  contactCta: "Talk to me first",
  defaultGroup: "personal",
  groups: [
    {
      id: "personal",
      label: "Personal",
      cards: [
        { name: "Awareness Personal Web", headline: "Easy to find", sub: "One page so people know you and how to reach you.", price: "300K–600K",
          features: ["1 page, responsive", "Short profile and photo", "All your social links", "Contact button", "SEO for your name", "2 revisions"], note: "Domain paid by the client." },
        { name: "Personal Web Branding", featured: true, headline: "Build your name", sub: "For professionals, creators and KOLs who want clients or brands to notice them.", price: "1.5M–3M",
          features: ["Multiple pages", "Portfolio or content gallery", "Media kit and collaboration rates", "Blog or newsletter", "Numbers and content updated in Google Sheets", "2 revisions"], note: "Domain paid by the client." },
        { name: "Student Starter", headline: "Ready to apply for jobs", sub: "A first personal website for students and fresh graduates.", price: "250K–500K",
          features: ["1 page, responsive", "Photo, bio and skills", "Portfolio or experience", "Links to your CV and LinkedIn", "2 revisions"], note: "Domain paid by the client." },
      ],
    },
    {
      id: "business",
      label: "Small Business",
      cards: [
        { name: "Standard", headline: "Business landing page", sub: "One page that introduces you to new customers.", price: "750K–1.5M",
          features: ["1 page, responsive", "WhatsApp chat button", "Google Maps and opening hours", "Basic SEO to show up on Google", "2 revisions"], note: "Domain paid by the client." },
        { name: "End-to-end Starter", featured: true, headline: "From design to live", sub: "A multi-page business website you can update yourself.", price: "1.5M–3M",
          features: ["3–5 pages", "UI design and code", "Update content yourself in Google Sheets", "Contact form", "Basic SEO", "Deployed and live", "2 revisions"], note: "Domain and backend not included." },
        { name: "SaaS", headline: "A subscription product", sub: "A web app with user accounts and a bigger system.", price: null,
          features: ["Requirements and flow discussion", "UI/UX design", "Frontend and backend", "Built in stages"], note: "Price depends on scope, after a consultation." },
      ],
    },
    {
      id: "agency",
      label: "Digital Agency",
      cards: [
        { name: "Proposal Phase", headline: "Help win the pitch", sub: "Fast visuals for your agency's client proposals.", price: "300K–700K", unit: "per pitch",
          features: ["Mockups of 1–3 key screens", "Or 1 simple HTML prototype", "Done in 1–2 days", "1 revision"], note: "Extra screens are charged separately." },
        { name: "UX Audit", featured: true, headline: "Find what confuses users", sub: "A review of a live product, with recommendations.", price: "3M–8M", unit: "per product",
          features: ["Review of the main flows", "Usability issues per screen", "Missed edge cases", "Improvement recommendations", "A report ready to share with the team"], note: "Price depends on the number of flows reviewed." },
        { name: "Consultant", headline: "Extra design hands", sub: "Design and design engineering help when your team is full.", price: "200K–350K", unit: "per hour",
          features: ["UI/UX and design systems", "Prototypes and frontend", "Design reviews for your team", "Hourly or monthly contract"], note: "Minimum hours agreed up front." },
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
    "Revisions as listed in each package. Anything outside the package is charged as an add-on.",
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

// Malay uses the English pricing text for now.
export const pricingContent: Record<Lang, PricingContent> = { en, id, ms: en };
