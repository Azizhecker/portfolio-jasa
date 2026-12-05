
import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Services from "@/components/sections/PublicServices";

export const metadata: Metadata = {
  title: "Layanan Digital",
  description:
    "Jelajahi layanan desain grafis, website, multimedia, pengolahan data, dan digital marketing.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-20">
        <Services />
      </main>

      <Footer />
    </>
  );
}
