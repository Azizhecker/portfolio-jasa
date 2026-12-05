
import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LegalPage from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Syarat dan Ketentuan",
};

const sections = [
  {
    title: "Ketentuan Umum",
    paragraphs: [
      "AzizBrandEskom menyediakan layanan desain, pengembangan website, multimedia, pengolahan data, dan layanan digital lainnya.",
      "Setiap proyek dilaksanakan berdasarkan ruang lingkup, harga, jadwal, dan hasil pekerjaan yang telah disepakati oleh pelanggan dan penyedia layanan.",
    ],
  },
  {
    title: "Harga dan Pemesanan",
    paragraphs: [
      "Harga yang ditampilkan pada website merupakan harga paket atau estimasi awal.",
      "Harga akhir ditentukan berdasarkan kebutuhan, kompleksitas, dan ruang lingkup proyek setelah konsultasi.",
    ],
  },
  {
    title: "Pembayaran",
    paragraphs: [
      "Pembayaran DP secara umum sebesar 50% dari nilai proyek yang disepakati sebelum pengerjaan dimulai.",
      "Sisa pembayaran dilakukan sesuai jadwal pembayaran yang telah disepakati sebelum penyerahan hasil akhir, kecuali terdapat kesepakatan lain.",
    ],
  },
  {
    title: "Waktu Pengerjaan",
    paragraphs: [
      "Estimasi pengerjaan dihitung berdasarkan kesepakatan proyek dan kelengkapan materi dari pelanggan.",
      "Perubahan kebutuhan atau keterlambatan pemberian materi dapat memengaruhi jadwal penyelesaian proyek.",
    ],
  },
  {
    title: "Revisi Pekerjaan",
    paragraphs: [
      "Jumlah revisi mengikuti paket layanan atau kesepakatan awal proyek.",
      "Revisi di luar ruang lingkup yang disepakati dapat memerlukan biaya dan waktu tambahan setelah mendapatkan persetujuan pelanggan.",
    ],
  },
  {
    title: "Pembatalan dan Pengembalian Dana",
    paragraphs: [
      "Pembatalan proyek harus dikomunikasikan melalui kontak resmi AzizBrandEskom.",
      "Pengembalian dana akan mempertimbangkan pekerjaan yang telah diselesaikan, biaya yang telah dikeluarkan, kesepakatan proyek, dan hak pelanggan berdasarkan peraturan yang berlaku.",
    ],
  },
  {
    title: "Hak Kekayaan Intelektual",
    paragraphs: [
      "Hak penggunaan hasil pekerjaan dan penyerahan file sumber mengikuti kesepakatan proyek.",
      "Aset, font, software, dan komponen pihak ketiga tetap tunduk pada lisensi masing-masing.",
      "Publikasi hasil pekerjaan sebagai portofolio dilakukan dengan memperhatikan izin pelanggan dan ketentuan kerahasiaan proyek.",
    ],
  },
  {
    title: "Domain, Hosting, dan Layanan Pihak Ketiga",
    paragraphs: [
      "Biaya domain, hosting, API, dan layanan pihak ketiga tidak termasuk dalam harga kecuali dinyatakan dalam paket atau kesepakatan.",
      "Ketentuan perpanjangan dan biaya layanan pihak ketiga akan diinformasikan sesuai kebutuhan proyek.",
    ],
  },
  {
    title: "Integritas Akademik",
    paragraphs: [
      "Layanan pengolahan data dan pendampingan penelitian ditujukan untuk mendukung kebutuhan teknis dan pembelajaran.",
      "AzizBrandEskom tidak menerima permintaan pemalsuan data, manipulasi hasil penelitian, atau tindakan yang melanggar integritas akademik.",
    ],
  },
  {
    title: "Penyelesaian Perselisihan",
    paragraphs: [
      "Apabila terjadi perbedaan pendapat, kedua pihak akan mengutamakan komunikasi dan penyelesaian secara musyawarah tanpa mengurangi hak berdasarkan hukum yang berlaku.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <LegalPage
        title="Syarat dan Ketentuan"
        subtitle="Ketentuan penggunaan layanan dan pemesanan proyek melalui AzizBrandEskom."
        sections={sections}
      />

      <Footer />
    </>
  );
}
