// Languages of the site. English lives at "/", Indonesian at "/id", Malay at "/ms".
export const locales = ["en", "id", "ms"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "en";

export function hasLocale(value: string): value is Lang {
  return (locales as readonly string[]).includes(value);
}

// Link to a page in the given language: localePath("id", "/works") → "/id/works".
export function localePath(lang: Lang, path: string): string {
  if (lang === defaultLang) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

// Path without its language prefix: "/id/works" → "/works", "/en/works" → "/works".
// (On English pages the router may report the internal "/en/..." path.)
export function barePath(pathname: string): string {
  return pathname.replace(/^\/(en|id|ms)(?=\/|$)/, "") || "/";
}

// Text from a sheet row in the requested language. Indonesian lives in "<key>_id" columns,
// English in the plain column; each falls back to the other when it's empty.
// Malay uses "<key>_ms" columns when the sheet has them, otherwise the English text.
export function pick(row: Record<string, string>, key: string, lang: Lang): string {
  const en = (row[key] ?? "").trim();
  const id = (row[`${key}_id`] ?? "").trim();
  if (lang === "ms") return (row[`${key}_ms`] ?? "").trim() || en || id;
  return lang === "id" ? id || en : en || id;
}

// Locale codes for dates and link previews.
export const dateLocale: Record<Lang, string> = { en: "en-US", id: "id-ID", ms: "ms-MY" };
export const ogLocale: Record<Lang, string> = { en: "en_US", id: "id_ID", ms: "ms_MY" };
// Name of each language, written in that language (for the language menu).
export const languageNames: Record<Lang, string> = { en: "English", id: "Bahasa Indonesia", ms: "Bahasa Melayu" };

export const dictionaries = {
  en: {
    meta: {
      title: "Ali Imran — AI Design Engineer",
      description:
        "Ali Imran is an AI Design Engineer who designs in Figma and ships product frontends with code and AI. 5+ years, SaaS, LMS and AI products.",
      works: "Works — Ali Imran",
      reading: "Reading — Ali Imran",
      writing: "Writing — Ali Imran",
      information: "Information — Ali Imran",
      pricing: "Pricing — Ali Imran",
      workNotFound: "Project not found",
      bookNotFound: "Book not found",
      postNotFound: "Article not found",
    },
    nav: { works: "Works", reading: "Reading", writing: "Writing", pricing: "Pricing", information: "Information" },
    header: {
      switchTo: "Language",
      theme: "Theme",
      light: "Light",
      dark: "Dark",
      system: "Follow device",
    },
    buttons: { getInTouch: "Get in Touch", downloadCv: "Download CV" },
    hero: {
      before: "Hi there! Welcome to my personal site.",
      im: "I'm",
      after: "— an AI Design Engineer who designs in Figma and ships with code and AI. It's a pleasure to meet you.",
    },
    stats: {
      title: "How can they be so confident in me?",
      body: "Because for the past five years, I've stayed committed to one thing: helping the products and teams I work with keep moving forward.",
      years: (n: number) => `${n} Years`,
      projects: (n: number) => `${n} Projects`,
      clients: (n: number) => `${n} ${n === 1 ? "Client" : "Clients"}`,
      yearsText: "Experienced in supporting products and teams to achieve continuous growth over the past five years.",
      projectsText: "Dozens of cross-industry projects, ranging from large corporations to digital startup products.",
      clientsText: "Trusted by clients across various sectors to design impactful digital experiences.",
    },
    readingSection: { title: "I read this recently and have summarized it here.", empty: "No books yet." },
    cta: {
      title: "Got an idea you want to develop? Let's talk about the future.",
      body: "Feel free to share anything with me. We'll begin with light discussions and turn them into something significant for the future.",
      photoAlt: "Photo of Ali Imran",
    },
    quote:
      "I am determined to spread kindness to everyone through my words and creations, so that we may share joy together.",
    footer: { tagline: "Let's step by stack", whatsappMessage: "Hi Imran, I'd like to have a quick chat" },
    works: {
      title: "Selected Work",
      empty: "No projects yet.",
      back: "← Back to Works",
      preview: (title: string) => `Preview of ${title}`,
      objective: "Objective",
      challenge: "The Challenge",
      solution: "The Solution",
      process: "Our Development Process",
      viewProject: "View project",
      weeks: (n: number) => `${n} ${n === 1 ? "week" : "weeks"}`,
    },
    reading: {
      title: "The last time I came across this!",
      intro:
        "Because for the past five years, I've stayed committed to one thing: helping the products and teams I work with keep moving forward.",
      listTitle: "I always love talking about books I've read. Here is a list of every review I have written, in chronological order:",
      emptyBooks: "No books yet.",
      emptyNotes: "No notes for this book yet.",
      notesList: "Notes",
      shareStory: "Share to Story",
      noAuthor: "Unknown author",
      finished: "Finished",
      notStarted: "Not started",
      page: "Page",
      chapter: "Chapter",
      minutesAgo: (n: number) => `${n} ${n === 1 ? "minute" : "minutes"} ago`,
      hoursAgo: (n: number) => `${n} ${n === 1 ? "hour" : "hours"} ago`,
      daysAgo: (n: number) => `${n} ${n === 1 ? "day" : "days"} ago`,
      weeksAgo: (n: number) => `${n} ${n === 1 ? "week" : "weeks"} ago`,
      monthsAgo: (n: number) => `${n} ${n === 1 ? "month" : "months"} ago`,
    },
    writing: {
      all: "All Writing",
      emptyCategory: "No articles in this category yet.",
      by: "by Ali Imran",
      minRead: (n: number) => `${n} min read`,
      lastEdited: "Last edited:",
      back: "← Back to Writing",
      inThisArticle: "In this Article",
      readMore: "Read More",
      share: "Share",
      shareTo: (name: string) => `Share to ${name}`,
      linkCopied: "Link copied! Instagram doesn't support sharing from the web, so paste this link in your bio or story.",
      photoBy: "Photo by",
      on: "on",
      prevSlide: "Previous slide",
      nextSlide: "Next slide",
      loadError: "This article can't be loaded right now. Please try again later.",
    },
    information: {
      greeting: "Hello, I'm Ali Imran",
      tagline: "I design, build, and shape digital products that turn complex problems into simple experiences.",
      journeyTitle: "Journey",
      journey: [
        "I started my journey in UI/UX Design, learning how people interact with products and technology.",
        "Over the years, my curiosity went beyond interfaces. I began exploring development, databases, business processes, and how products actually work behind the screen.",
        "Today, I combine Product Design, Product Development, and AI to build digital products from ideas into real, usable solutions.",
      ],
      beyondTitle: "Beyond",
      beyond: [
        "I don't see myself as just a designer or developer.",
        "I enjoy moving between disciplines — understanding a business problem, shaping the product, designing the experience, building the technology, and figuring out how everything connects.",
        "My biggest interest today is SaaS: creating products that solve recurring problems, simplify complex workflows, and create long-term value for businesses and their users.",
      ],
      missionTitle:
        "I want to turn complicated processes, information, and workflows into products that feel simple and intuitive.",
      missionParagraphs: [
        "I believe the best products happen when design and engineering work together. I enjoy being the bridge between both worlds.",
        "I'm interested in building products that don't just look good, but solve real problems and make people's work easier.",
      ],
      skillsTitle:
        "I work across design, technology, and creative — bringing ideas from concept to something people can actually use.",
      skills: [
        "I design AI features and build them into real products. With Claude Code I take a design from Figma to a production frontend, so engineering teams can focus on the backend and products ship faster.",
        "I design digital products by combining user needs, business goals, and technology into clear and meaningful experiences. I focus on creating interfaces that are intuitive, consistent, scalable, and easy to use.",
        "I turn product ideas and designs into functional digital products. I enjoy working across frontend, mobile, backend, and database architecture while using AI to accelerate development, experimentation, and iteration.",
        "I build visual identities and marketing materials that keep a brand consistent across every touchpoint, from logo and guidelines to campaign and social media assets.",
        "I produce and edit product videos and social content, using motion and storytelling to explain what a product does and why it matters.",
      ],
    },
  },
  id: {
    meta: {
      title: "Ali Imran — AI Design Engineer",
      description:
        "Ali Imran adalah AI Design Engineer yang mendesain di Figma dan membangun frontend produk dengan kode dan AI. 5+ tahun, produk SaaS, LMS dan AI.",
      works: "Karya — Ali Imran",
      reading: "Bacaan — Ali Imran",
      writing: "Tulisan — Ali Imran",
      information: "Tentang — Ali Imran",
      pricing: "Harga — Ali Imran",
      workNotFound: "Project tidak ditemukan",
      bookNotFound: "Buku tidak ditemukan",
      postNotFound: "Tulisan tidak ditemukan",
    },
    nav: { works: "Karya", reading: "Bacaan", writing: "Tulisan", pricing: "Harga", information: "Tentang" },
    header: {
      switchTo: "Bahasa",
      theme: "Tema",
      light: "Terang",
      dark: "Gelap",
      system: "Ikuti perangkat",
    },
    buttons: { getInTouch: "Hubungi Saya", downloadCv: "Unduh CV" },
    hero: {
      before: "Halo! Selamat datang di situs pribadi saya.",
      im: "Saya",
      after: "— AI Design Engineer yang mendesain di Figma lalu mewujudkannya dengan kode dan AI. Senang bertemu dengan Anda.",
    },
    stats: {
      title: "Kenapa mereka bisa begitu percaya pada saya?",
      body: "Karena selama lima tahun terakhir, saya konsisten pada satu hal: membantu produk dan tim yang saya dukung untuk terus bergerak maju.",
      years: (n: number) => `${n} Tahun`,
      projects: (n: number) => `${n} Project`,
      clients: (n: number) => `${n} Klien`,
      yearsText: "Berpengalaman mendukung produk dan tim untuk terus bertumbuh selama lima tahun terakhir.",
      projectsText: "Puluhan project lintas industri, dari perusahaan besar hingga produk startup digital.",
      clientsText: "Dipercaya klien dari berbagai sektor untuk merancang pengalaman digital yang berdampak.",
    },
    readingSection: { title: "Buku yang baru saya baca dan rangkum di sini.", empty: "Belum ada bacaan." },
    cta: {
      title: "Punya ide yang ingin dikembangkan? Yuk, bicarakan masa depan.",
      body: "Ceritakan apa saja ke saya. Kita mulai dari obrolan ringan, lalu ubah jadi sesuatu yang berarti untuk masa depan.",
      photoAlt: "Foto Ali Imran",
    },
    quote:
      "Saya bertekad menebar kebaikan untuk semua orang lewat kata dan karya, agar kita bisa berbagi kebahagiaan bersama.",
    footer: { tagline: "Let's step by stack", whatsappMessage: "Halo Imran, saya mau diskusi sebentar" },
    works: {
      title: "Karya Pilihan",
      empty: "Belum ada project.",
      back: "← Kembali ke Karya",
      preview: (title: string) => `Pratinjau ${title}`,
      objective: "Tujuan",
      challenge: "Tantangan",
      solution: "Solusi",
      process: "Proses Pengembangan",
      viewProject: "Lihat project",
      weeks: (n: number) => `${n} minggu`,
    },
    reading: {
      title: "Terakhir kali saya menemukan ini!",
      intro:
        "Karena selama lima tahun terakhir, saya konsisten pada satu hal: membantu produk dan tim yang saya dukung untuk terus bergerak maju.",
      listTitle: "Saya selalu senang membahas buku yang sudah saya baca. Berikut semua ulasan yang pernah saya tulis, berurutan dari yang pertama:",
      emptyBooks: "Belum ada buku.",
      emptyNotes: "Belum ada catatan untuk buku ini.",
      notesList: "Daftar Catatan",
      shareStory: "Bagikan ke Story",
      noAuthor: "Tanpa penulis",
      finished: "Selesai dibaca",
      notStarted: "Belum dibaca",
      page: "Halaman",
      chapter: "Bab",
      minutesAgo: (n: number) => `${n} menit lalu`,
      hoursAgo: (n: number) => `${n} jam lalu`,
      daysAgo: (n: number) => `${n} hari lalu`,
      weeksAgo: (n: number) => `${n} minggu lalu`,
      monthsAgo: (n: number) => `${n} bulan lalu`,
    },
    writing: {
      all: "Semua Tulisan",
      emptyCategory: "Belum ada tulisan di kategori ini.",
      by: "oleh Ali Imran",
      minRead: (n: number) => `${n} menit baca`,
      lastEdited: "Terakhir diedit:",
      back: "← Kembali ke Tulisan",
      inThisArticle: "Di Artikel Ini",
      readMore: "Baca Juga",
      share: "Bagikan",
      shareTo: (name: string) => `Bagikan ke ${name}`,
      linkCopied: "Link disalin! Instagram tidak mendukung share langsung dari web, jadi tempel link ini di bio atau story kamu.",
      photoBy: "Foto oleh",
      on: "di",
      prevSlide: "Slide sebelumnya",
      nextSlide: "Slide selanjutnya",
      loadError: "Artikel ini belum bisa dimuat. Coba lagi nanti.",
    },
    information: {
      greeting: "Halo, saya Ali Imran",
      tagline: "Saya mendesain, membangun, dan membentuk produk digital yang mengubah masalah rumit menjadi pengalaman yang sederhana.",
      journeyTitle: "Perjalanan",
      journey: [
        "Saya memulai perjalanan di UI/UX Design, mempelajari bagaimana orang berinteraksi dengan produk dan teknologi.",
        "Seiring waktu, rasa penasaran saya melampaui tampilan. Saya mulai mendalami development, database, proses bisnis, dan cara produk benar-benar bekerja di balik layar.",
        "Kini saya menggabungkan Product Design, Product Development, dan AI untuk membangun produk digital, dari ide hingga solusi nyata yang bisa dipakai.",
      ],
      beyondTitle: "Lebih Jauh",
      beyond: [
        "Saya tidak melihat diri saya hanya sebagai designer atau developer.",
        "Saya senang berpindah antardisiplin: memahami masalah bisnis, membentuk produk, mendesain pengalaman, membangun teknologinya, dan mencari tahu bagaimana semuanya saling terhubung.",
        "Minat terbesar saya saat ini adalah SaaS: menciptakan produk yang menyelesaikan masalah berulang, menyederhanakan alur kerja yang rumit, dan memberi nilai jangka panjang bagi bisnis dan penggunanya.",
      ],
      missionTitle:
        "Saya ingin mengubah proses, informasi, dan alur kerja yang rumit menjadi produk yang terasa sederhana dan intuitif.",
      missionParagraphs: [
        "Saya percaya produk terbaik lahir ketika desain dan engineering bekerja bersama. Saya senang menjadi jembatan di antara keduanya.",
        "Saya tertarik membangun produk yang bukan hanya enak dilihat, tetapi juga menyelesaikan masalah nyata dan memudahkan pekerjaan orang.",
      ],
      skillsTitle:
        "Saya bekerja di bidang desain, teknologi, dan kreatif, membawa ide dari konsep menjadi sesuatu yang benar-benar bisa dipakai orang.",
      skills: [
        "Saya mendesain fitur AI dan membangunnya ke dalam produk nyata. Dengan Claude Code, saya membawa desain dari Figma ke frontend produksi, sehingga tim engineering bisa fokus di backend dan produk rilis lebih cepat.",
        "Saya mendesain produk digital dengan menggabungkan kebutuhan pengguna, tujuan bisnis, dan teknologi menjadi pengalaman yang jelas dan bermakna. Saya fokus membuat antarmuka yang intuitif, konsisten, scalable, dan mudah dipakai.",
        "Saya mengubah ide dan desain produk menjadi produk digital yang berfungsi. Saya senang bekerja di frontend, mobile, backend, dan arsitektur database, sambil memakai AI untuk mempercepat development, eksperimen, dan iterasi.",
        "Saya membangun identitas visual dan materi pemasaran yang menjaga brand tetap konsisten di setiap titik sentuh, dari logo dan panduan brand hingga aset kampanye dan media sosial.",
        "Saya memproduksi dan mengedit video produk serta konten media sosial, memakai motion dan storytelling untuk menjelaskan apa yang dilakukan produk dan mengapa itu penting.",
      ],
    },
  },
  ms: {
    meta: {
      title: "Ali Imran — AI Design Engineer",
      description:
        "Ali Imran ialah AI Design Engineer yang mereka bentuk di Figma dan membina frontend produk dengan kod dan AI. 5+ tahun, produk SaaS, LMS dan AI.",
      works: "Hasil Kerja — Ali Imran",
      reading: "Bacaan — Ali Imran",
      writing: "Penulisan — Ali Imran",
      information: "Tentang Saya — Ali Imran",
      pricing: "Harga — Ali Imran",
      workNotFound: "Projek tidak dijumpai",
      bookNotFound: "Buku tidak dijumpai",
      postNotFound: "Artikel tidak dijumpai",
    },
    nav: { works: "Hasil Kerja", reading: "Bacaan", writing: "Penulisan", pricing: "Harga", information: "Tentang Saya" },
    header: {
      switchTo: "Bahasa",
      theme: "Tema",
      light: "Cerah",
      dark: "Gelap",
      system: "Ikut peranti",
    },
    buttons: { getInTouch: "Hubungi Saya", downloadCv: "Muat Turun CV" },
    hero: {
      before: "Hai! Selamat datang ke laman peribadi saya.",
      im: "Saya",
      after: "— seorang AI Design Engineer yang mereka bentuk di Figma dan menghasilkan produk dengan kod dan AI. Gembira berkenalan dengan anda.",
    },
    stats: {
      title: "Kenapa mereka begitu yakin dengan saya?",
      body: "Kerana sepanjang lima tahun ini, saya kekal komited pada satu perkara: membantu produk dan pasukan yang saya sokong terus bergerak ke hadapan.",
      years: (n: number) => `${n} Tahun`,
      projects: (n: number) => `${n} Projek`,
      clients: (n: number) => `${n} Klien`,
      yearsText: "Berpengalaman menyokong produk dan pasukan untuk terus berkembang sepanjang lima tahun ini.",
      projectsText: "Puluhan projek merentas industri, daripada syarikat besar hingga produk syarikat permulaan digital.",
      clientsText: "Dipercayai oleh klien daripada pelbagai sektor untuk mereka bentuk pengalaman digital yang memberi impak.",
    },
    readingSection: { title: "Saya baru membaca ini dan merumuskannya di sini.", empty: "Belum ada buku." },
    cta: {
      title: "Ada idea yang ingin dibangunkan? Mari bincang tentang masa depan.",
      body: "Kongsikan apa sahaja dengan saya. Kita mulakan dengan perbincangan santai dan jadikannya sesuatu yang bermakna untuk masa depan.",
      photoAlt: "Foto Ali Imran",
    },
    quote:
      "Saya bertekad menyebarkan kebaikan kepada semua orang melalui kata-kata dan karya saya, supaya kita dapat berkongsi kegembiraan bersama.",
    footer: { tagline: "Let's step by stack", whatsappMessage: "Hai Imran, saya ingin berbual sebentar" },
    works: {
      title: "Hasil Kerja Pilihan",
      empty: "Belum ada projek.",
      back: "← Kembali ke Hasil Kerja",
      preview: (title: string) => `Pratonton ${title}`,
      objective: "Objektif",
      challenge: "Cabaran",
      solution: "Penyelesaian",
      process: "Proses Pembangunan Kami",
      viewProject: "Lihat projek",
      weeks: (n: number) => `${n} minggu`,
    },
    reading: {
      title: "Kali terakhir saya menemui ini!",
      intro:
        "Kerana sepanjang lima tahun ini, saya kekal komited pada satu perkara: membantu produk dan pasukan yang saya sokong terus bergerak ke hadapan.",
      listTitle: "Saya suka berbincang tentang buku yang telah saya baca. Ini senarai semua ulasan yang pernah saya tulis, mengikut urutan masa:",
      emptyBooks: "Belum ada buku.",
      emptyNotes: "Belum ada catatan untuk buku ini.",
      notesList: "Senarai Catatan",
      shareStory: "Kongsi ke Story",
      noAuthor: "Penulis tidak diketahui",
      finished: "Selesai",
      notStarted: "Belum dimulakan",
      page: "Halaman",
      chapter: "Bab",
      minutesAgo: (n: number) => `${n} minit lalu`,
      hoursAgo: (n: number) => `${n} jam lalu`,
      daysAgo: (n: number) => `${n} hari lalu`,
      weeksAgo: (n: number) => `${n} minggu lalu`,
      monthsAgo: (n: number) => `${n} bulan lalu`,
    },
    writing: {
      all: "Semua Penulisan",
      emptyCategory: "Belum ada artikel dalam kategori ini.",
      by: "oleh Ali Imran",
      minRead: (n: number) => `${n} minit bacaan`,
      lastEdited: "Kali terakhir disunting:",
      back: "← Kembali ke Penulisan",
      inThisArticle: "Dalam Artikel Ini",
      readMore: "Baca Lagi",
      share: "Kongsi",
      shareTo: (name: string) => `Kongsi ke ${name}`,
      linkCopied: "Pautan disalin! Instagram tidak menyokong perkongsian dari web, jadi tampal pautan ini di bio atau story anda.",
      photoBy: "Foto oleh",
      on: "di",
      prevSlide: "Slaid sebelumnya",
      nextSlide: "Slaid seterusnya",
      loadError: "Artikel ini tidak dapat dimuatkan sekarang. Sila cuba lagi nanti.",
    },
    information: {
      greeting: "Hai, saya Ali Imran",
      tagline: "Saya mereka bentuk, membina dan membentuk produk digital yang mengubah masalah rumit menjadi pengalaman yang mudah.",
      journeyTitle: "Perjalanan",
      journey: [
        "Saya memulakan perjalanan dalam Reka Bentuk UI/UX, mempelajari cara orang berinteraksi dengan produk dan teknologi.",
        "Dari tahun ke tahun, rasa ingin tahu saya melangkaui antara muka. Saya mula meneroka pembangunan, pangkalan data, proses perniagaan dan cara sesebuah produk sebenarnya berfungsi di sebalik skrin.",
        "Hari ini, saya menggabungkan Product Design, Product Development dan AI untuk membina produk digital daripada idea hingga menjadi penyelesaian sebenar yang boleh digunakan.",
      ],
      beyondTitle: "Lebih Daripada Itu",
      beyond: [
        "Saya tidak melihat diri saya sekadar pereka atau pembangun.",
        "Saya suka bergerak antara disiplin — memahami masalah perniagaan, membentuk produk, mereka bentuk pengalaman, membina teknologi dan memahami bagaimana semuanya berhubung.",
        "Minat terbesar saya kini ialah SaaS: mencipta produk yang menyelesaikan masalah berulang, memudahkan aliran kerja yang rumit dan memberi nilai jangka panjang kepada perniagaan serta penggunanya.",
      ],
      missionTitle:
        "Saya mahu mengubah proses, maklumat dan aliran kerja yang rumit menjadi produk yang terasa mudah dan intuitif.",
      missionParagraphs: [
        "Saya percaya produk terbaik terhasil apabila reka bentuk dan kejuruteraan bekerja bersama. Saya suka menjadi jambatan antara kedua-duanya.",
        "Saya berminat membina produk yang bukan sahaja cantik, tetapi menyelesaikan masalah sebenar dan memudahkan kerja orang.",
      ],
      skillsTitle:
        "Saya bekerja merentas reka bentuk, teknologi dan kreatif — membawa idea daripada konsep kepada sesuatu yang benar-benar boleh digunakan.",
      skills: [
        "Saya mereka bentuk ciri AI dan membinanya ke dalam produk sebenar. Dengan Claude Code, saya membawa reka bentuk dari Figma ke frontend produksi, supaya pasukan kejuruteraan boleh fokus pada backend dan produk dilancarkan lebih cepat.",
        "Saya mereka bentuk produk digital dengan menggabungkan keperluan pengguna, matlamat perniagaan dan teknologi menjadi pengalaman yang jelas dan bermakna. Saya fokus mencipta antara muka yang intuitif, konsisten, boleh dikembangkan dan mudah digunakan.",
        "Saya mengubah idea dan reka bentuk produk menjadi produk digital yang berfungsi. Saya suka bekerja merentas frontend, mudah alih, backend dan seni bina pangkalan data sambil menggunakan AI untuk mempercepat pembangunan, eksperimen dan iterasi.",
        "Saya membina identiti visual dan bahan pemasaran yang memastikan jenama kekal konsisten di setiap titik sentuhan, daripada logo dan garis panduan hingga aset kempen dan media sosial.",
        "Saya menghasilkan dan menyunting video produk serta kandungan media sosial, menggunakan gerakan dan penceritaan untuk menerangkan apa yang dilakukan sesebuah produk dan kenapa ia penting.",
      ],
    },
  },
};

export type Dictionary = (typeof dictionaries)["en"];

// Build fails if the Indonesian dictionary misses a key of the English one.
dictionaries.id satisfies Dictionary;
dictionaries.ms satisfies Dictionary;

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}
