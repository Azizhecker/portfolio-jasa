
"use client";

import { useMemo, useState } from "react";

import {
  Search,
  ChevronLeft,
  ChevronRight,
  Database,
} from "lucide-react";

import AdminEmptyState from "./AdminEmptyState";

export type AdminRow = Record<string, unknown>;

export interface AdminColumn {
  key: string;
  label: string;
  aliases?: string[];
  type?: "text" | "currency" | "date" | "status";
}

interface AdminDataTableProps {
  title: string;
  columns: AdminColumn[];
  rows: AdminRow[];
  emptyDescription?: string;
}

const statusLabels: Record<string, string> = {
  true: "Aktif",
  false: "Tidak Aktif",
  active: "Aktif",
  inactive: "Tidak Aktif",
  published: "Dipublikasikan",
  draft: "Draft",
  pending: "Menunggu",
  consultation: "Konsultasi",
  waiting_payment: "Menunggu Pembayaran",
  in_progress: "Pengerjaan",
  review: "Review",
  revision: "Revisi",
  completed: "Selesai",
  cancelled: "Dibatalkan",
  verified: "Terverifikasi",
  rejected: "Ditolak",
  paid: "Lunas",
  unpaid: "Belum Dibayar",
  approved: "Disetujui",
  basic: "Basic",
  standard: "Standard",
  premium: "Premium",
  down_payment: "DP",
  installment: "Cicilan",
  final_payment: "Pelunasan",
  bank_transfer: "Transfer Bank",
  e_wallet: "Dompet Digital",
  cash: "Tunai",
  other: "Lainnya",
  dp: "DP",
  final: "Pelunasan",
  refund: "Refund",
};

function readValue(
  row: AdminRow,
  column: AdminColumn
) {
  const keys = [
    column.key,
    ...(column.aliases ?? []),
  ];

  for (const key of keys) {
    const value = row[key];

    if (value !== undefined && value !== null) {
      return value;
    }
  }

  return null;
}

function formatValue(
  value: unknown,
  type: AdminColumn["type"]
) {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "-";
  }

  if (type === "currency") {
    const amount = Number(value);

    if (!Number.isFinite(amount)) {
      return "-";
    }

    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  if (type === "date") {
    const date = new Date(String(value));

    if (Number.isNaN(date.getTime())) {
      return String(value);
    }

    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Jakarta",
    }).format(date);
  }

  if (type === "status") {
    const status = String(value).toLowerCase();

    return statusLabels[status] ?? String(value);
  }

  if (Array.isArray(value)) {
    return value.join(", ");
  }

  if (typeof value === "object") {
    return "-";
  }

  return String(value);
}

function statusColor(value: unknown) {
  const status = String(value).toLowerCase();

  if (
    [
      "true",
      "active",
      "completed",
      "verified",
      "published",
      "paid",
      "approved",
    ].includes(status)
  ) {
    return "bg-emerald-500/10 text-emerald-400";
  }

  if (
    [
      "cancelled",
      "rejected",
      "refund",
    ].includes(status)
  ) {
    return "bg-red-500/10 text-red-400";
  }

  if (
    [
      "pending",
      "waiting_payment",
      "unpaid",
      "revision",
    ].includes(status)
  ) {
    return "bg-amber-500/10 text-amber-400";
  }

  if (
    [
      "false",
      "inactive",
      "draft",
    ].includes(status)
  ) {
    return "bg-slate-500/10 text-slate-400";
  }

  return "bg-indigo-500/10 text-indigo-300";
}

export default function AdminDataTable({
  title,
  columns,
  rows,
  emptyDescription,
}: AdminDataTableProps) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filteredRows = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) {
      return rows;
    }

    return rows.filter((row) =>
      columns.some((column) =>
        formatValue(
          readValue(row, column),
          column.type
        )
          .toLowerCase()
          .includes(keyword)
      )
    );
  }, [rows, columns, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRows.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);

  const startIndex =
    (currentPage - 1) * pageSize;

  const visibleRows = filteredRows.slice(
    startIndex,
    startIndex + pageSize
  );

  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#10141f]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-6">
        <div className="flex items-center gap-3">
          <Database
            size={22}
            className="text-indigo-400"
          />

          <div>
            <h2 className="text-xl font-bold">
              {title}
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {rows.length} data dimuat
            </p>
          </div>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="search"
            aria-label="Cari data"
            placeholder="Cari data..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            className="w-full rounded-xl border border-white/10 bg-[#080b12] py-3 pl-11 pr-4 text-sm outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {filteredRows.length === 0 ? (
        <AdminEmptyState
          title={
            search
              ? "Data tidak ditemukan"
              : "Belum ada data"
          }
          description={
            search
              ? "Coba gunakan kata kunci pencarian lainnya."
              : emptyDescription
          }
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-175 text-left text-sm">
            <thead className="border-b border-white/10 bg-white/5 text-slate-400">
              <tr>
                <th className="p-5">No.</th>

                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="whitespace-nowrap p-5 font-medium"
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {visibleRows.map((row, index) => (
                <tr
                  key={String(
                    row.id ?? startIndex + index
                  )}
                  className="border-b border-white/5 transition hover:bg-white/5"
                >
                  <td className="p-5 text-slate-500">
                    {startIndex + index + 1}
                  </td>

                  {columns.map((column) => {
                    const value = readValue(
                      row,
                      column
                    );

                    return (
                      <td
                        key={column.key}
                        className="max-w-80 p-5"
                      >
                        {column.type === "status" &&
                        value !== null ? (
                          <span
                            className={`inline-block rounded-full px-3 py-1.5 text-xs ${statusColor(value)}`}
                          >
                            {formatValue(
                              value,
                              column.type
                            )}
                          </span>
                        ) : (
                            <span className="wrap-break-word text-slate-300">
                            {formatValue(
                                value,
                                column.type
                            )}
                            </span>
                        )}
                      </td>
                    );
                  })}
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
            aria-label="Jumlah data per halaman"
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
            dari {filteredRows.length} data
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Halaman sebelumnya"
            disabled={currentPage === 1}
            onClick={() =>
              setPage(currentPage - 1)
            }
            className="rounded-lg border border-white/10 p-2 hover:bg-white/5 disabled:opacity-30"
          >
            <ChevronLeft size={18} />
          </button>

          <span className="text-xs text-slate-400">
            {currentPage} / {totalPages}
          </span>

          <button
            type="button"
            aria-label="Halaman berikutnya"
            disabled={currentPage >= totalPages}
            onClick={() =>
              setPage(currentPage + 1)
            }
            className="rounded-lg border border-white/10 p-2 hover:bg-white/5 disabled:opacity-30"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
