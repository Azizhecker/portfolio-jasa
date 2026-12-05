
import type { Project } from "@/types/project";

export const projects: Project[] = [
  // ==========================================
  // PROJECT 01
  // KLASIFIKASI KECANDUAN SMARTPHONE
  // ==========================================
  {
    id: 1,

    slug: "klasifikasi-kecanduan-smartphone",

    title:
      "Sistem Web Klasifikasi Tingkat Kecanduan Smartphone pada Balita",

    category: "Machine Learning",

    description:
      "Pengembangan sistem berbasis web untuk mengklasifikasikan tingkat kecanduan smartphone pada balita menggunakan algoritma Random Forest.",

    overview:
      "Proyek penelitian yang mengimplementasikan algoritma Random Forest untuk mengklasifikasikan tingkat kecanduan smartphone pada balita ke dalam tiga kategori, yaitu rendah, sedang, dan tinggi. Sistem dilengkapi dengan dashboard analisis, pengelolaan dataset, evaluasi model, dan visualisasi hasil klasifikasi.",

    year: "2026",

    client: "Proyek Penelitian",

    role: "Machine Learning & Web Developer",

    technologies: [
      "Random Forest",
      "Machine Learning",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
    ],

    features: [
      "Dashboard analisis data",
      "Pengelolaan dataset",
      "Klasifikasi menggunakan Random Forest",
      "Klasifikasi kategori rendah, sedang, dan tinggi",
      "Evaluasi performa model",
      "Visualisasi hasil klasifikasi",
      "Sistem berbasis website",
    ],

    thumbnail: "/images/portfolio/balita.png",

    gallery: [
      "/images/portfolio/balita.png",
    ],

    featured: true,

    serviceSlug: "pengolahan-data",

    // Tambahkan jika website sudah online.
    // demoUrl: "",

    // Tambahkan jika repository boleh dipublikasikan.
    // githubUrl: "",
  },

  // ==========================================
  // PROJECT 02
  // LOGO PKKMB UNIMAL
  // ==========================================
  {
    id: 2,

    slug: "logo-pkkmb-unimal",

    title: "PKKMB UNIMAL 2025 — Visual Identity",

    category: "Desain Grafis",

    description:
      "Perancangan logo dan identitas visual untuk kegiatan Pengenalan Kehidupan Kampus bagi Mahasiswa Baru Universitas Malikussaleh.",

    overview:
      "Proyek perancangan identitas visual PKKMB Universitas Malikussaleh tahun 2025 dengan pendekatan desain yang profesional, kreatif, dan sesuai dengan karakter kegiatan mahasiswa baru.",

    year: "2025",

    client: "PKKMB UNIMAL",

    role: "Graphic Designer",

    technologies: [
      "Graphic Design",
      "Vector Design",
      "Visual Identity",
      "Branding",
    ],

    features: [
      "Perancangan konsep visual",
      "Desain logo kegiatan",
      "Identitas visual",
      "Komposisi desain",
      "Eksplorasi warna",
      "Representasi karakter kegiatan",
    ],

    thumbnail: "/images/portfolio/Logopkkmb.png",

    gallery: [
      "/images/portfolio/Logopkkmb.png",
    ],

    featured: true,

    serviceSlug: "desain-logo",
  },

  // ==========================================
  // PROJECT 03
  // PREDIKSI PRODUKSI KELAPA SAWIT
  // ==========================================
  {
    id: 3,

    slug: "prediksi-kelapa-sawit",

    title: "Palm Oil Production Prediction System",

    category: "Machine Learning",

    description:
      "Sistem prediksi produksi kelapa sawit menggunakan algoritma Random Forest berbasis website.",

    overview:
      "Proyek pengembangan sistem prediksi produksi kelapa sawit berdasarkan variabel pertanian menggunakan algoritma Random Forest. Sistem dirancang untuk membantu proses pengolahan data, analisis, evaluasi model, serta visualisasi hasil prediksi secara terstruktur.",

    year: "2026",

    client: "Proyek Penelitian",

    role: "Machine Learning & Web Developer",

    technologies: [
      "Python",
      "Flask",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Random Forest",
      "Machine Learning",
    ],

    features: [
      "Pengolahan dataset pertanian",
      "Data preprocessing",
      "Training dan testing model",
      "Prediksi produksi kelapa sawit",
      "Evaluasi performa model",
      "Visualisasi hasil prediksi",
      "Sistem prediksi berbasis website",
    ],

    thumbnail: "/images/portfolio/sawit.png",

    gallery: [
      "/images/portfolio/sawit.png",
    ],

    featured: true,

    serviceSlug: "pengolahan-data",

    // Tambahkan jika website sudah online.
    // demoUrl: "",

    // Tambahkan jika repository boleh dipublikasikan.
    // githubUrl: "",
  },

  // ==========================================
  // PROJECT 04
  // AKSI BANTU - GEMASTIK
  // ==========================================
  {
    id: 4,

    slug: "aksi-bantu",

    title: "Aksi Bantu — UI/UX Design",

    category: "UI/UX",

    description:
      "Proyek perancangan antarmuka dan pengalaman pengguna untuk kompetisi GEMASTIK.",

    overview:
      "Aksi Bantu merupakan proyek perancangan antarmuka dan pengalaman pengguna dengan pendekatan desain yang berorientasi pada kebutuhan pengguna. Proyek ini menggabungkan konsep desain visual, kemudahan penggunaan, dan pengembangan prototype sebagai bagian dari kompetisi GEMASTIK.",

    year: "2023",

    client: "Proyek Kompetisi GEMASTIK",

    role: "UI/UX Designer",

    technologies: [
      "UI Design",
      "UX Design",
      "Prototyping",
      "User Interface",
      "User Experience",
    ],

    features: [
      "Eksplorasi kebutuhan pengguna",
      "Perancangan antarmuka",
      "Desain pengalaman pengguna",
      "Pengembangan prototype",
      "Komposisi visual",
    ],

    thumbnail: "/images/portfolio/aksi-bantu.webp",

    gallery: [
      "/images/portfolio/aksi-bantu.webp",
    ],

    featured: true,

    serviceSlug: "website-umkm",

    // Bisa diisi dengan link prototype Figma.
    // demoUrl: "",
  },

  // ==========================================
  // PROJECT 05
  // SOCIAL MEDIA POSTER DESIGN
  // ==========================================
  {
    id: 5,

    slug: "poster-design",

    title: "Social Media Poster Design",

    category: "Desain Grafis",

    description:
      "Perancangan desain poster kreatif untuk kebutuhan konten, promosi, dan komunikasi visual di media sosial.",

    overview:
      "Proyek desain komunikasi visual yang berfokus pada pengembangan konten media sosial dengan pendekatan kreatif, komposisi visual yang menarik, serta pemilihan warna dan tipografi yang sesuai dengan karakter konten.",

    year: "2025",

    client: "Proyek Desain Poster",

    role: "Graphic Designer",

    technologies: [
      "Graphic Design",
      "Visual Communication",
      "Social Media Design",
      "Typography",
    ],

    features: [
      "Pengembangan konsep kreatif",
      "Desain poster media sosial",
      "Komposisi visual",
      "Pemilihan warna",
      "Pengaturan tipografi",
      "Komunikasi visual",
    ],

    thumbnail: "/images/portfolio/tiktoknight.webp",

    gallery: [
      "/images/portfolio/tiktoknight.webp",
    ],

    featured: true,

    serviceSlug: "desain-poster",
  },
];

// ==========================================
// KATEGORI PORTOFOLIO
// ==========================================

export const projectCategories = [
  "Semua",
  ...Array.from(
    new Set(
      projects.map((project) => project.category)
    )
  ),
];

// ==========================================
// PORTOFOLIO PILIHAN HOMEPAGE
// ==========================================

export const featuredProjects = projects.filter(
  (project) => project.featured
);
