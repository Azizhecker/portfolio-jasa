
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PricingCard from "@/components/ui/PricingCard";

import {
  formatRupiah,
} from "@/data/services";

import { getPublicCatalog } from "@/lib/public-catalog";
import { Suspense } from "react";
import {getSettings} from "@/lib/public-business";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const {services} = await getPublicCatalog();

  const service = services.find(
    (item) => item.slug === slug
  );

  if (!service) {
    return { title: "Layanan Tidak Ditemukan" };
  }

  return {
    title: service.title,
    description: service.description,
  };
}

async function Content({
  params,
}: PageProps) {
  const { slug } = await params;
  const {services, serviceDetails} = await getPublicCatalog();
 const settings=await getSettings();
 const whatsappLink=(title:string)=>settings.whatsapp?`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent("Halo, saya tertarik dengan "+title)}`:"/#contact";

  const service = services.find(
    (item) => item.slug === slug
  );

  const detail = serviceDetails[slug];

  if (!service || !detail) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-20">

        <section className="grid-background border-b border-white/5 px-6 py-16 md:py-24">
          <div className="mx-auto max-w-7xl">

            <div className="mb-10 flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <Link href="/" className="hover:text-white">
                Beranda
              </Link>

              <ChevronRight size={15} />

              <Link
                href="/services"
                className="hover:text-white"
              >
                Layanan
              </Link>

              <ChevronRight size={15} />

              <span className="text-indigo-400">
                {service.title}
              </span>
            </div>

            <Link
              href="/services"
              className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
            >
              <ArrowLeft size={17} />
              Kembali ke layanan
            </Link>

            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-400">
              {service.category}
            </p>

            <h1 className="gradient-text text-4xl font-extrabold leading-tight md:text-7xl">
              {service.title}
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-slate-400">
              {detail.overview}
            </p>

            <div className="mt-8 flex flex-wrap gap-5">
              {detail.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-2 text-sm text-slate-300"
                >
                  <CheckCircle2
                    size={19}
                    className="text-indigo-400"
                  />
                  {benefit}
                </div>
              ))}
            </div>

            <div className="mt-10">
              <p className="text-sm text-slate-500">
                Harga mulai dari
              </p>

              <p className="mt-2 text-3xl font-bold">
                {formatRupiah(service.minPrice)}
              </p>
            </div>

          </div>
        </section>

        <section className="px-6 py-24">
          <div className="mx-auto max-w-7xl">

            <div className="mb-16 text-center">
              <p className="mb-4 text-sm font-semibold tracking-widest text-indigo-400">
                PRICING PACKAGES
              </p>

              <h2 className="text-4xl font-bold md:text-5xl">
                Pilih Paket
                <span className="gradient-text">
                  {" "}Terbaik Anda.
                </span>
              </h2>

              <p className="mt-5 text-slate-400">
                Sesuaikan paket dengan kebutuhan dan anggaran.
              </p>
            </div>

            {detail.packages.length === 0 && <p className="text-center text-slate-400">Belum ada paket aktif. Silakan konsultasikan kebutuhan Anda.</p>}
            <div className="grid gap-8 lg:grid-cols-3">
              {detail.packages.map((plan) => (
                <PricingCard
                  key={plan.id}
                  plan={plan}
                  serviceSlug={service.slug}
                  unit={service.unit}
                />
              ))}
            </div>

            <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-slate-500">
              Harga dan estimasi pengerjaan dapat berubah
              sesuai kompleksitas proyek. Biaya domain,
              hosting, aset berbayar, dan kebutuhan tambahan
              dihitung terpisah jika diperlukan.
            </p>

          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-5xl rounded-3xl border border-indigo-500/20 bg-indigo-950/30 p-10 text-center">

            <h2 className="text-3xl font-bold">
              Butuh Paket Custom?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Konsultasikan kebutuhan Anda untuk mendapatkan
              penawaran yang lebih sesuai.
            </p>

            <a
              href={whatsappLink(service.title) === "#contact"
                ? "/#contact"
                : whatsappLink(service.title)}
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-emerald-600 px-6 py-4 font-semibold hover:bg-emerald-500"
            >
              <MessageCircle size={20} />
              Konsultasi Sekarang
            </a>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default function ServiceDetailPage(props: PageProps) { return <Suspense fallback={<p className="p-24 text-center">Memuat layanan...</p>}><Content {...props}/></Suspense>; }
