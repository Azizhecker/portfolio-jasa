
export interface FAQItem {
  id: number;
  category: string;
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    id: 1,
    category: "Umum",
    question: "Apa itu AzizBrandEskom?",
    answer:
      "AzizBrandEskom merupakan Creative & Technology Studio yang menyediakan layanan desain grafis, pengembangan website, multimedia, pengolahan data, machine learning, dan digital marketing.",
  },
  {
    id: 2,
    category: "Pemesanan",
    question: "Bagaimana cara memesan layanan?",
    answer:
      "Pilih layanan dan paket yang tersedia, isi formulir pemesanan, kemudian lanjutkan konsultasi melalui WhatsApp untuk membahas kebutuhan proyek.",
  },
  {
    id: 3,
    category: "Pembayaran",
    question: "Apakah harus membayar DP?",
    answer:
      "Secara umum, pembayaran DP sebesar 50% dilakukan setelah harga dan ruang lingkup proyek disepakati. Ketentuan khusus dapat disesuaikan berdasarkan kesepakatan.",
  },
  {
    id: 4,
    category: "Pembayaran",
    question: "Apakah harga masih bisa dinegosiasikan?",
    answer:
      "Harga dapat disesuaikan berdasarkan tingkat kompleksitas, kebutuhan, ruang lingkup, dan waktu pengerjaan proyek.",
  },
  {
    id: 5,
    category: "Pengerjaan",
    question: "Berapa lama waktu pengerjaan proyek?",
    answer:
      "Waktu pengerjaan bergantung pada jenis layanan, paket, kompleksitas, dan kelengkapan materi yang diberikan pelanggan. Estimasi akan dikonfirmasi sebelum proyek dimulai.",
  },
  {
    id: 6,
    category: "Pengerjaan",
    question: "Apakah saya bisa meminta revisi?",
    answer:
      "Ya. Jumlah dan ruang lingkup revisi mengikuti paket layanan serta kesepakatan awal proyek. Perubahan besar di luar kesepakatan dapat dikenakan biaya tambahan.",
  },
  {
    id: 7,
    category: "Website",
    question: "Apakah harga website sudah termasuk domain dan hosting?",
    answer:
      "Domain, hosting, dan layanan pihak ketiga tidak termasuk kecuali secara tertulis dinyatakan dalam paket atau kesepakatan proyek.",
  },
  {
    id: 8,
    category: "Website",
    question: "Apakah website dapat dibuka melalui smartphone?",
    answer:
      "Layanan pengembangan website dirancang agar responsif dan dapat digunakan melalui berbagai ukuran layar sesuai ruang lingkup proyek.",
  },
  {
    id: 9,
    category: "Website",
    question: "Apakah saya mendapatkan source code?",
    answer:
      "Penyerahan source code mengikuti paket dan kesepakatan proyek. Lisensi komponen pihak ketiga tetap mengikuti ketentuan masing-masing.",
  },
  {
    id: 10,
    category: "Data Science",
    question: "Apakah menerima jasa pengolahan data penelitian?",
    answer:
      "Kami menyediakan bantuan teknis berupa pembersihan data, visualisasi, analisis, implementasi algoritma, evaluasi model, dan pendampingan pembelajaran. Kami tidak menyediakan pemalsuan data atau pengerjaan akademik yang melanggar integritas penelitian.",
  },
  {
    id: 11,
    category: "Umum",
    question: "Apakah menerima pelanggan dari luar Aceh?",
    answer:
      "Ya. Konsultasi dan pengerjaan layanan digital dapat dilakukan secara online sehingga pelanggan tidak harus berada di Aceh.",
  },
  {
    id: 12,
    category: "Pemesanan",
    question: "Apakah bisa memesan layanan di luar paket?",
    answer:
      "Bisa. Hubungi kami untuk mendiskusikan kebutuhan khusus dan mendapatkan penawaran harga sesuai ruang lingkup proyek.",
  },
];

export const faqCategories = [
  "Semua",
  ...Array.from(
    new Set(faqs.map((item) => item.category))
  ),
];
