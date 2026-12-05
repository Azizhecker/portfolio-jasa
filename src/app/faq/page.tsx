
import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FAQ from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Pertanyaan umum mengenai layanan, pemesanan, pembayaran, dan pengerjaan proyek AzizBrandEskom.",
};

export default function FAQPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-20">
        <FAQ fullPage />
      </main>

      <Footer />
    </>
  );
}
