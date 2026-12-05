
import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LegalPage from "@/components/ui/LegalPage";

import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
};

const sections = [
  {
    title: "Informasi yang Dikumpulkan",
    paragraphs: [
      "Informasi yang diberikan melalui formulir pemesanan dapat meliputi nama, nomor WhatsApp, alamat email, jenis layanan, kebutuhan proyek, dan estimasi waktu pengerjaan.",
    ],
  },
  {
    title: "Penggunaan Informasi",
    paragraphs: [
      "Informasi digunakan untuk menanggapi konsultasi, memproses permintaan proyek, menyusun penawaran, dan melakukan komunikasi terkait layanan.",
    ],
  },
  {
    title: "Penyimpanan Informasi",
    paragraphs: [
      "Pada versi awal website, formulir pemesanan tidak menyimpan data ke database AzizBrandEskom. Informasi formulir diteruskan ke WhatsApp ketika pelanggan melanjutkan proses pemesanan.",
      "Percakapan dan dokumen proyek dapat disimpan untuk kebutuhan pelaksanaan layanan dan administrasi sesuai kebutuhan serta ketentuan yang berlaku.",
    ],
  },
  {
    title: "Layanan Pihak Ketiga",
    paragraphs: [
      "Website dapat menggunakan layanan pihak ketiga untuk hosting dan komunikasi, termasuk WhatsApp.",
      "Penggunaan layanan tersebut juga tunduk pada kebijakan privasi penyedia layanan masing-masing.",
    ],
  },
  {
    title: "Kerahasiaan Informasi",
    paragraphs: [
      "Informasi pelanggan tidak dipublikasikan sebagai portofolio atau materi promosi tanpa izin yang sesuai.",
      "Akses terhadap informasi pelanggan dibatasi untuk kebutuhan pelaksanaan layanan dan kewajiban yang berlaku.",
    ],
  },
  {
    title: "Hak Pelanggan",
    paragraphs: [
      "Pelanggan dapat menghubungi AzizBrandEskom untuk meminta informasi mengenai data pribadinya, mengajukan koreksi, atau meminta penghapusan sesuai ketentuan yang berlaku.",
    ],
  },
  {
    title: "Kontak",
    paragraphs: [
      siteConfig.email
        ? `Pertanyaan mengenai kebijakan privasi dapat disampaikan melalui email ${siteConfig.email} atau kontak resmi yang tersedia pada website.`
        : "Pertanyaan mengenai kebijakan privasi dapat disampaikan melalui kontak resmi yang tersedia pada website.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />

      <LegalPage
        title="Kebijakan Privasi"
        subtitle="Informasi mengenai penggunaan dan perlindungan data pelanggan AzizBrandEskom."
        sections={sections}
      />

      <Footer />
    </>
  );
}
