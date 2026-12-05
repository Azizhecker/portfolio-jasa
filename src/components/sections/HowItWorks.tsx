
import Link from "next/link";

import {
  MousePointerClick,
  MessageCircle,
  Wallet,
  Laptop,
  RefreshCw,
  PackageCheck,
  ArrowUpRight,
} from "lucide-react";

const steps = [
  {
    icon: MousePointerClick,
    title: "Pilih Layanan",
    description:
      "Pilih jenis layanan dan paket yang sesuai dengan kebutuhan Anda.",
  },
  {
    icon: MessageCircle,
    title: "Konsultasi",
    description:
      "Diskusikan detail kebutuhan, ruang lingkup, harga, dan estimasi pengerjaan.",
  },
  {
    icon: Wallet,
    title: "Pembayaran DP",
    description:
      "Lakukan pembayaran DP sesuai kesepakatan sebelum proyek dimulai.",
  },
  {
    icon: Laptop,
    title: "Pengerjaan",
    description:
      "Proyek dikerjakan berdasarkan kebutuhan dan kesepakatan yang telah dibuat.",
  },
  {
    icon: RefreshCw,
    title: "Review & Revisi",
    description:
      "Periksa hasil pekerjaan dan ajukan revisi sesuai paket yang dipilih.",
  },
  {
    icon: PackageCheck,
    title: "Serah Terima",
    description:
      "Lakukan pelunasan dan terima hasil akhir proyek Anda.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-y border-white/5 bg-[#0b0e17] px-6 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">

          <p className="mb-4 text-sm font-semibold tracking-widest text-indigo-400">
            HOW IT WORKS
          </p>

          <h2 className="text-4xl font-extrabold md:text-5xl">
            Mudah, Jelas, dan Terstruktur.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-slate-400">
            Enam langkah sederhana untuk memulai
            dan menyelesaikan proyek digital Anda.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative rounded-3xl border border-white/10 bg-[#10141f] p-8 transition hover:border-indigo-500/50"
            >
              <span className="absolute right-6 top-5 text-5xl font-extrabold text-white/5">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="mb-6 inline-flex rounded-xl bg-indigo-500/10 p-4 text-indigo-400">
                <step.icon size={28} />
              </div>

              <h3 className="text-xl font-bold">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                {step.description}
              </p>

            </div>
          ))}

        </div>

        <div className="mt-12 text-center">
          <Link
            href="/order"
            className="inline-flex items-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 font-semibold hover:bg-indigo-500"
          >
            Mulai Pemesanan
            <ArrowUpRight size={20} />
          </Link>
        </div>

      </div>

    </section>
  );
}
