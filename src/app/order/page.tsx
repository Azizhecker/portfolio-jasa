
import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import OrderForm from "@/components/sections/OrderForm";

import { getPublicCatalog } from "@/lib/public-catalog";
import { getSettings } from "@/lib/public-business";
import { createClient } from "@/lib/supabase/server";

type Query = Promise<{
  service?: string;
  package?: string;
}>;

export const metadata: Metadata = {
  title: "Pemesanan Jasa",
  description:
    "Pesan layanan digital AzizBrandEskom sesuai kebutuhan proyek Anda.",
};

async function OrderContent({
  searchParams,
}: {
  searchParams: Query;
}) {
  // Mencegah Blocking Route saat prerendering.
  await connection();

  // Membaca layanan dan paket dari URL.
  const q = await searchParams;
  const params = new URLSearchParams();

  for (const key of ["service", "package"] as const) {
    if (typeof q[key] === "string") {
      params.set(key, q[key]);
    }
  }

  // Memeriksa autentikasi pelanggan.
  const db = await createClient();

  const {
    data: { user },
  } = await db.auth.getUser();

  // Jika belum login, arahkan ke halaman akun.
  // Pilihan layanan dan paket tetap dipertahankan.
  if (!user) {
    const queryString = params.toString();

    const nextUrl = queryString
      ? `/order?${queryString}`
      : "/order";

    redirect(
      `/account?next=${encodeURIComponent(nextUrl)}`
    );
  }

  // Mengambil pengaturan website dan katalog layanan.
  const [settings, catalog] = await Promise.all([
    getSettings(),
    getPublicCatalog(),
  ]);

  const { services, serviceDetails } = catalog;

  // Hanya menampilkan layanan yang memiliki paket.
  const available = services.filter(
    (service) =>
      (serviceDetails[service.slug]?.packages?.length ?? 0) > 0
  );

  // Menampilkan informasi jika belum ada paket aktif.
  if (!available.length) {
    return (
      <p className="rounded-xl border border-white/10 p-8">
        Belum ada paket yang dapat dipesan.
        Silakan hubungi kami.
      </p>
    );
  }

  // Menampilkan formulir setelah pelanggan login.
  return (
    <OrderForm
      services={available}
      serviceDetails={serviceDetails}
      whatsapp={settings.whatsapp}
    />
  );
}

export default function OrderPage({
  searchParams,
}: {
  searchParams: Query;
}) {
  return (
    <>
      <Navbar />

      <main className="min-h-screen px-6 pb-24 pt-40">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14">
            <p className="mb-4 text-sm font-semibold tracking-widest text-indigo-400">
              START YOUR PROJECT
            </p>

            <h1 className="text-4xl font-extrabold md:text-6xl">
              Mulai
              <span className="gradient-text">
                {" "}Proyek Anda.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-slate-400">
              Lengkapi informasi berikut agar kami dapat
              memahami kebutuhan proyek Anda.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="rounded-2xl border border-white/10 p-10 text-center text-slate-400">
                Memuat formulir pemesanan...
              </div>
            }
          >
            <OrderContent searchParams={searchParams} />
          </Suspense>

        </div>
      </main>

      <Footer />
    </>
  );
}
