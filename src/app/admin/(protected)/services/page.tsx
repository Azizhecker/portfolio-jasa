
import Link from "next/link";
import { Suspense } from "react";

import {
  Plus,
  Pencil,
  Layers,
} from "lucide-react";

import {
  requireAdmin,
} from "@/lib/auth/admin";

import DeleteServiceButton from
  "@/components/admin/DeleteServiceButton";

function rupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

async function ServicesContent() {
  const { supabase } =
    await requireAdmin();

  const {
    data: services,
    error,
  } = await supabase
    .from("services")
    .select("*")
    .order("sort_order", {
      ascending: true,
    })
    .order("id", {
      ascending: true,
    });

  if (error) {
    return (
      <p className="text-red-400">
        Gagal mengambil data layanan.
      </p>
    );
  }

  const items = services ?? [];

  return (
    <div className="space-y-8">

      <div className="flex flex-wrap items-center justify-between gap-5">

        <div>
          <p className="mb-3 text-xs font-semibold tracking-widest text-indigo-400">
            SERVICE MANAGEMENT
          </p>

          <h1 className="text-3xl font-extrabold">
            Manajemen Layanan
          </h1>

          <p className="mt-3 text-slate-400">
            Kelola seluruh layanan AzizBrandEskom.
          </p>
        </div>

        <Link
          href="/admin/services/new"
          className="inline-flex items-center gap-3 rounded-xl bg-indigo-600 px-5 py-3 font-semibold hover:bg-indigo-500"
        >
          <Plus size={20} />
          Tambah Layanan
        </Link>

      </div>

      {/* STATISTICS */}
      <div className="grid gap-5 sm:grid-cols-3">

        {[
          {
            title: "Total Layanan",
            value: items.length,
          },
          {
            title: "Layanan Aktif",
            value: items.filter(
              (item) => item.is_active
            ).length,
          },
          {
            title: "Tidak Aktif",
            value: items.filter(
              (item) => !item.is_active
            ).length,
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 bg-[#10141f] p-6"
          >
            <Layers
              size={25}
              className="mb-4 text-indigo-400"
            />

            <p className="text-sm text-slate-400">
              {item.title}
            </p>

            <p className="mt-3 text-3xl font-extrabold">
              {item.value}
            </p>
          </div>
        ))}

      </div>

      {/* SERVICE TABLE */}
      <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#10141f]">

        <div className="border-b border-white/10 p-6">
          <h2 className="text-xl font-bold">
            Daftar Layanan
          </h2>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-225 text-left text-sm">

            <thead className="bg-white/5 text-slate-400">

              <tr>
                <th className="p-5">No.</th>
                <th className="p-5">Layanan</th>
                <th className="p-5">Kategori</th>
                <th className="p-5">Harga</th>
                <th className="p-5">Status</th>
                <th className="p-5">Aksi</th>
              </tr>

            </thead>

            <tbody>

              {items.map((service, index) => (
                <tr
                  key={service.id}
                  className="border-b border-white/5 hover:bg-white/5"
                >
                  <td className="p-5 text-slate-500">
                    {index + 1}
                  </td>

                  <td className="p-5">

                    <p className="font-semibold">
                      {service.title}
                    </p>

                    <p className="mt-2 text-xs text-slate-500">
                      {service.slug}
                    </p>

                  </td>

                  <td className="p-5 text-slate-400">
                    {service.category}
                  </td>

                  <td className="p-5">

                    <p className="font-semibold">
                      {rupiah(
                        Number(service.min_price)
                      )}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      s.d.{" "}
                      {rupiah(
                        Number(service.max_price)
                      )}
                    </p>

                  </td>

                  <td className="p-5">

                    <span
                      className={`rounded-full px-3 py-1.5 text-xs ${
                        service.is_active
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-slate-500/10 text-slate-400"
                      }`}
                    >
                      {service.is_active
                        ? "Aktif"
                        : "Tidak Aktif"}
                    </span>

                  </td>

                  <td className="p-5">

                    <div className="flex items-start gap-3">

                      <Link
                        href={`/admin/services/${service.id}/edit`}
                        title="Edit layanan"
                        aria-label={`Edit ${service.title}`}
                        className="rounded-lg bg-indigo-500/10 p-3 text-indigo-400 hover:bg-indigo-500/20"
                      >
                        <Pencil size={17} />
                      </Link>

                      <DeleteServiceButton
                        id={service.id}
                        title={service.title}
                      />

                    </div>

                  </td>
                </tr>
              ))}

              {items.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="p-12 text-center text-slate-500"
                  >
                    Belum ada layanan.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <p className="text-slate-400">
          Memuat layanan...
        </p>
      }
    >
      <ServicesContent />
    </Suspense>
  );
}
