
"use client";

import { useState } from "react";

import {
  Search,
  Pencil,
  Trash2,
  Star,
  ChevronLeft,
  ChevronRight,
  Power,
} from "lucide-react";

import AdminEmptyState from "../AdminEmptyState";

import type {
  AdminPackage,
  AdminServiceOption,
} from "@/types/admin-package";

interface PackageTableProps {
  packages: AdminPackage[];
  services: AdminServiceOption[];
  busy: boolean;
  onEdit: (item: AdminPackage) => void;
  onDelete: (item: AdminPackage) => void;
  onToggle: (item: AdminPackage) => void;
}

function rupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

const selectClass =
  "rounded-xl border border-white/10 bg-[#080b12] px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500";

export default function PackageTable({
  packages,
  services,
  busy,
  onEdit,
  onDelete,
  onToggle,
}: PackageTableProps) {
  const [search, setSearch] = useState("");
  const [serviceFilter, setServiceFilter] =
    useState("all");

  const [levelFilter, setLevelFilter] =
    useState("all");

  const [statusFilter, setStatusFilter] =
    useState("all");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const serviceMap = new Map(
    services.map((service) => [
      service.id,
      service.title,
    ])
  );

  const filtered = packages.filter((item) => {
    const keyword = search.trim().toLowerCase();

    const searchable = [
      item.title,
      item.name,
      serviceMap.get(item.service_id) ?? "",
      item.description,
      ...item.features,
    ]
      .join(" ")
      .toLowerCase();

    return (
      searchable.includes(keyword) &&
      (
        serviceFilter === "all" ||
        String(item.service_id) === serviceFilter
      ) &&
      (
        levelFilter === "all" ||
        item.name === levelFilter
      ) &&
      (
        statusFilter === "all" ||
        String(item.is_active) === statusFilter
      )
    );
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / pageSize)
  );

  const currentPage = Math.min(
    page,
    totalPages
  );

  const startIndex =
    (currentPage - 1) * pageSize;

  const visible = filtered.slice(
    startIndex,
    startIndex + pageSize
  );

  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#10141f]">
      <div className="space-y-5 border-b border-white/10 p-6">
        <div>
          <h2 className="text-xl font-bold">
            Daftar Paket Harga
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {packages.length} paket tersedia
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              type="search"
              aria-label="Cari paket"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Cari paket..."
              className="w-full rounded-xl border border-white/10 bg-[#080b12] py-3 pl-11 pr-4 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <select
            aria-label="Filter layanan"
            value={serviceFilter}
            onChange={(event) => {
              setServiceFilter(event.target.value);
              setPage(1);
            }}
            className={selectClass}
          >
            <option value="all">
              Semua Layanan
            </option>

            {services.map((service) => (
              <option
                key={service.id}
                value={service.id}
              >
                {service.title}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter level paket"
            value={levelFilter}
            onChange={(event) => {
              setLevelFilter(event.target.value);
              setPage(1);
            }}
            className={selectClass}
          >
            <option value="all">
              Semua Level
            </option>

            <option value="Basic">Basic</option>
            <option value="Standard">Standard</option>
            <option value="Premium">Premium</option>
          </select>

          <select
            aria-label="Filter status"
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value);
              setPage(1);
            }}
            className={selectClass}
          >
            <option value="all">
              Semua Status
            </option>

            <option value="true">Aktif</option>
            <option value="false">Nonaktif</option>
          </select>
        </div>
      </div>

      {visible.length === 0 ? (
        <AdminEmptyState
          title="Paket tidak ditemukan"
          description="Belum ada paket yang sesuai dengan pencarian atau filter."
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-225 text-left text-sm">
            <thead className="bg-white/5 text-slate-400">
              <tr>
                <th className="p-5">No.</th>
                <th className="p-5">Nama Paket</th>
                <th className="p-5">Layanan</th>
                <th className="p-5">Level</th>
                <th className="p-5">Harga</th>
                <th className="p-5">Durasi</th>
                <th className="p-5">Status</th>
                <th className="p-5">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {visible.map((item, index) => (
                <tr
                  key={item.id}
                  className="border-b border-white/5 hover:bg-white/5"
                >
                  <td className="p-5 text-slate-500">
                    {startIndex + index + 1}
                  </td>

                  <td className="p-5">
                    <div className="font-semibold">
                      {item.title}
                    </div>

                    {item.popular && (
                      <span className="mt-2 inline-flex items-center gap-1 text-xs text-amber-400">
                        <Star size={12} />
                        Rekomendasi
                      </span>
                    )}
                  </td>

                  <td className="p-5 text-slate-400">
                    {serviceMap.get(
                      item.service_id
                    ) ?? "-"}
                  </td>

                  <td className="p-5">
                    <span
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                        item.name === "Premium"
                          ? "bg-purple-500/10 text-purple-400"
                          : item.name === "Standard"
                            ? "bg-indigo-500/10 text-indigo-400"
                            : "bg-slate-500/10 text-slate-400"
                      }`}
                    >
                      {item.name}
                    </span>
                  </td>

                  <td className="whitespace-nowrap p-5 font-semibold text-indigo-300">
                    {rupiah(item.price)}
                  </td>

                  <td className="p-5 text-slate-400">
                    {item.duration}
                  </td>

                  <td className="p-5">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs ${
                        item.is_active
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-slate-500/10 text-slate-400"
                      }`}
                    >
                      {item.is_active
                        ? "Aktif"
                        : "Nonaktif"}
                    </span>
                  </td>

                  <td className="p-5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => onEdit(item)}
                        title="Edit paket"
                        aria-label={`Edit ${item.title}`}
                        className="rounded-lg bg-indigo-500/10 p-2.5 text-indigo-400 hover:bg-indigo-500/20 disabled:opacity-40"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => onToggle(item)}
                        title={
                          item.is_active
                            ? "Nonaktifkan paket"
                            : "Aktifkan paket"
                        }
                        aria-label={
                          item.is_active
                            ? `Nonaktifkan ${item.title}`
                            : `Aktifkan ${item.title}`
                        }
                        className={`rounded-lg p-2.5 disabled:opacity-40 ${
                          item.is_active
                            ? "bg-amber-500/10 text-amber-400"
                            : "bg-emerald-500/10 text-emerald-400"
                        }`}
                      >
                        <Power size={16} />
                      </button>

                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => onDelete(item)}
                        title="Hapus paket"
                        aria-label={`Hapus ${item.title}`}
                        className="rounded-lg bg-red-500/10 p-2.5 text-red-400 hover:bg-red-500/20 disabled:opacity-40"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 p-5">
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span>Tampilkan</span>

          <select
            aria-label="Jumlah paket per halaman"
            value={pageSize}
            onChange={(event) => {
              setPageSize(
                Number(event.target.value)
              );
              setPage(1);
            }}
            className="rounded-lg border border-white/10 bg-[#080b12] px-3 py-2"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>

          <span>
            dari {filtered.length} paket
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() =>
              setPage(currentPage - 1)
            }
            aria-label="Halaman sebelumnya"
            className="rounded-lg border border-white/10 p-2 disabled:opacity-30"
          >
            <ChevronLeft size={18} />
          </button>

          <span className="text-xs text-slate-400">
            {currentPage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() =>
              setPage(currentPage + 1)
            }
            aria-label="Halaman berikutnya"
            className="rounded-lg border border-white/10 p-2 disabled:opacity-30"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
