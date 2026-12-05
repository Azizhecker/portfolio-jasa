
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import {
  formatRupiah,
} from "@/data/services";

import { getPublicCatalog } from "@/lib/public-catalog";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Daftar Harga",
  description:
    "Daftar harga lengkap layanan digital AzizBrandEskom.",
};

async function Content() {
  const {services,serviceDetails} = await getPublicCatalog();
  return (
    <>
      <Navbar />

      <main className="min-h-screen px-6 pb-24 pt-40">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="mb-4 text-sm font-semibold tracking-widest text-indigo-400">
              TRANSPARENT PRICING
            </p>

            <h1 className="text-4xl font-extrabold md:text-6xl">
              Harga yang
              <span className="gradient-text">
                {" "}Transparan.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-slate-400">
              Bandingkan seluruh paket layanan dan pilih
              solusi yang sesuai dengan kebutuhan Anda.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-200 text-left">

              <thead className="bg-[#151a29]">
                <tr>
                  {[
                    "Layanan",
                    "Basic",
                    "Standard",
                    "Premium",
                    "Detail",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="p-5 text-sm font-semibold text-slate-300"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {services.map((service) => (
                  <tr
                    key={service.id}
                    className="border-t border-white/5 bg-[#10141f] transition hover:bg-white/5"
                  >
                    <td className="p-5">
                      <p className="font-semibold">
                        {service.title}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Per {service.unit}
                      </p>
                    </td>

                    {(["Basic", "Standard", "Premium"] as const).map(level => {
                      const plan = serviceDetails[service.slug].packages.find(p => p.name === level);
                      return <td key={level} className="whitespace-nowrap p-5 text-sm">{plan ? formatRupiah(plan.price) : "—"}</td>;
                    })}

                    <td className="p-5">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300"
                      >
                        Lihat Paket
                        <ArrowUpRight size={16} />
                      </Link>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          <p className="mt-8 text-center text-sm text-slate-500">
            Harga merupakan harga awal sesuai ruang lingkup paket.
            Kebutuhan tambahan akan dikonsultasikan terlebih dahulu.
          </p>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default function PricingPage() { return <Suspense fallback={<p className="p-24 text-center">Memuat data...</p>}><Content/></Suspense>; }
