// Labels come from the dictionary in app/i18n.ts.
export const navLinks = [
  { key: "works", href: "/works" },
  { key: "reading", href: "/reading" },
  { key: "writing", href: "/writing" },
  { key: "pricing", href: "/pricing" },
  { key: "information", href: "/information" },
] as const;

export const clientLogos = [
  { name: "Museum Nasional", bg: "#FFF8E9", src: "/images/logo-client/client-logo-01.png" },
  { name: "Pemkot Mojokerto", bg: "#FFFDB5", src: "/images/logo-client/client-logo-02.png" },
  { name: "Rajawali Nusindo", bg: "#EFFFDD", src: "/images/logo-client/client-logo-03.png" },
  { name: "Telkom Indonesia", bg: "#F4F4F4", src: "/images/logo-client/client-logo-04.png" },
  { name: "Kementerian Kebudayaan", bg: "#FFF8E9", src: "/images/logo-client/client-logo-05.png" },
  { name: "Jasa Raharja", bg: "#016DB7", src: "/images/logo-client/client-logo-06.png" },
  { name: "RS Pondok Indah", bg: "#27B364", src: "/images/logo-client/client-logo-07.png" },
  { name: "Lintasarta", bg: "#EBF9FF", src: "/images/logo-client/client-logo-08.png" },
  { name: "AWS", bg: "#FFF0DA", src: "/images/logo-client/client-logo-09.png" },
  { name: "Bank Jawa Barat", bg: "#DFF3FF", src: "/images/logo-client/client-logo-10.png" },
  { name: "ECGO EV Moto", bg: "#C4FFDF", src: "/images/logo-client/client-logo-11.png" },
  { name: "Convert Textured", bg: "#000000", src: "/images/logo-client/client-logo-12.png" },
  { name: "ITDRI", bg: "#DAFBFF", src: "/images/logo-client/client-logo-13.png" },
  { name: "Agrinesia", bg: "#D8FFE8", src: "/images/logo-client/client-logo-14.png" },
  { name: "Opus Park Sentul", bg: "#AC8230", src: "/images/logo-client/client-logo-15.png" },
  { name: "Baja Perkasa Sentosa", bg: "#343739", src: "/images/logo-client/client-logo-16.png" },
  { name: "Axiata", bg: "#FFF0F5", src: "/images/logo-client/client-logo-17.png" },
  { name: "Yamaha", bg: "#FFE4E5", src: "/images/logo-client/client-logo-18.png" },
  { name: "PowerXellence", bg: "#ffffff", src: "/images/logo-client/client-logo-19.png" },
  { name: "Setali Indonesia", bg: "#323563", src: "/images/logo-client/client-logo-20.png" },
  { name: "A Mild", bg: "#FFE4E5", src: "/images/logo-client/client-logo-21.png" },
  { name: "Clas Mild", bg: "#2C386F", src: "/images/logo-client/client-logo-22.png" },
  { name: "Redhill NXG", bg: "#FF4E42", src: "/images/logo-client/client-logo-23.png" },
  { name: "Senayan Golf Club", bg: "#162E54", src: "/images/logo-client/client-logo-24.png" },
  { name: "AWS", bg: "#ffffff", src: "/images/logo-client/client-logo-25.png" },
  
];
// ... (bagian atas file: navLinks, clientLogos, brandLogos, dst)

export type Stat = {
  label: string;
  icon: string;
  bg: string;
  border: string;
  shadow: string;
  text: string;
};

export type StatConfig = {
  id: "years" | "project" | "client";
  icon: string;
  bg: string;
  border: string;
  shadow: string;
  text: string;
};

export const statsConfig: StatConfig[] = [
  {
    id: "years",
    icon: "/images/icon-card/icon-card-1.png",
    bg: "var(--color-card-red-bg)",
    border: "var(--color-card-red-border)",
    shadow: "var(--color-card-red-shadow)",
    text: "Experienced in supporting products and teams to achieve continuous growth over the past five years.",
  },
  {
    id: "project",
    icon: "/images/icon-card/icon-card-2.png",
    bg: "var(--color-card-yellow-bg)",
    border: "var(--color-card-yellow-border)",
    shadow: "var(--color-card-yellow-shadow)",
    text: "Dozens of cross-industry projects, ranging from large corporations to digital startup products.",
  },
  {
    id: "client",
    icon: "/images/icon-card/icon-card-3.png",
    bg: "var(--color-card-purple-bg)",
    border: "var(--color-card-purple-border)",
    shadow: "var(--color-card-purple-shadow)",
    text: "Trusted by clients across various sectors to design impactful digital experiences.",
  },
];

// ... (bagian bawah file: type Project, projects, readingList, dst)


export type Book = {
  title: string;
  author: string;
  href: string;
};

export const readingList: Book[] = [
  {
    title: "The Power of Habits",
    author: "Carlhes Guhigg",
    href: "/reading/the-power-of-habits",
  },
  {
    title: "Bicara Itu Ada Seninya",
    author: "Oh Su Hyang",
    href: "/reading/bicara-itu-ada-seninya",
  },
  {
    title: "Filosofi Teras",
    author: "Henry Manmpiring",
    href: "/reading/filosofi-teras",
  },
];

export type BlogPost = {
  title: string;
  excerpt: string;
  image: string;
  href: string;
  category: string;
  date: string;
};

export const contactInfo = {
  brandName: "imran.\ngembira",
  tagline: "Let's step by stack",
  email: "sapa@imrangembira.com",
  whatsapp: "(62) 851 5673 9506",
  whatsappMessage: "Halo im, Gua mau diskusi bentar",
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/imrangembira/" },
    { name: "Dribbble", href: "https://dribbble.com/imrangembira" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/gembira/" },
    { name: "Figma", href: "https://www.figma.com/@gembira" },
  ],
};


export type SkillCategory = {
  title: string;
  description: string;
  tags: string[];
};

export const profileInfo = {
  greeting: "Helo I'm Ali Imran",
  tagline: "I design, build, and shape digital products that turn complex problems into simple experiences.",
  journey: [
    "I started my journey in UI/UX Design, learning how people interact with products and technology.",
    "Over the years, my curiosity went beyond interfaces. I began exploring development, databases, business processes, and how products actually work behind the screen.",
    "Today, I combine Product Design, Product Development, and AI to build digital products from ideas into real, usable solutions.",
  ],
  beyond: [
    "I don't see myself as just a designer or developer.",
    "I enjoy moving between disciplines — understanding a business problem, shaping the product, designing the experience, building the technology, and figuring out how everything connects.",
    "My biggest interest today is SaaS: creating products that solve recurring problems, simplify complex workflows, and create long-term value for businesses and their users.",
  ],
  missionTitle: "I want to turn complicated processes, information, and workflows into products that feel simple and intuitive.",
  missionParagraphs: [
    "I believe the best products happen when design and engineering work together. I enjoy being the bridge between both worlds.",
    "I'm interested in building products that don't just look good, but solve real problems and make people's work easier.",
  ],
  skillsTitle: "I work across design, technology, and creative — bringing ideas from concept to something people can actually use.",
};

export const skillCategories: SkillCategory[] = [
  {
    title: "AI Design Engineering",
    description:
      "I design AI features and build them into real products. With Claude Code I take a design from Figma to a production frontend, so engineering teams can focus on the backend and products ship faster.",
    tags: [
      "Claude Code",
      "AI-Assisted Development",
      "AI Feature UX",
      "Rapid Prototyping",
      "Design to Code",
      "Frontend Development",
    ],
  },
  {
    title: "Product Design",
    description:
      "I design digital products by combining user needs, business goals, and technology into clear and meaningful experiences. I focus on creating interfaces that are intuitive, consistent, scalable, and easy to use.",
    tags: [
      "Design Systems",
      "Design Tokens",
      "UI/UX Design",
      "Interaction Design",
      "Wireframing",
      "Prototyping",
      "User Flows",
      "Dashboard Design",
      "SaaS UX",
    ],
  },
  {
    title: "Product Development",
    description:
      "I turn product ideas and designs into functional digital products. I enjoy working across frontend, mobile, backend, and database architecture while using AI to accelerate development, experimentation, and iteration.",
    tags: [
      "React.js",
      "Next.js",
      "Vue.js",
      "Nuxt.js",
      "React Native",
      "Flutter",
      "Kotlin",
      "Swift",
      "Python",
      "Django",
      "Java",
      ".NET",
      "Database Design",
    ],
  },
  {
    title: "Branding & Graphic Design",
    description:
      "I build visual identities and marketing materials that keep a brand consistent across every touchpoint, from logo and guidelines to campaign and social media assets.",
    tags: ["Brand Strategy", "Marketing Collateral", "Social Media Design", "Graphic Design", "Visual Identity", "Logo Design"],
  },
  {
    title: "Editor & Videographer",
    description:
      "I produce and edit product videos and social content, using motion and storytelling to explain what a product does and why it matters.",
    tags: ["Video Editing", "Motion Graphics", "Product Videos", "Social Media Content", "Visual Storytelling", "Content Production", "Creative Direction"],
  },
];