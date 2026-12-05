
import { Suspense } from "react";

import {
  Database,
  ListChecks,
  Activity,
  AlertCircle,
} from "lucide-react";

import { requireAdmin } from "@/lib/auth/admin";

import {
  adminModules,
  type AdminModuleKey,
} from "@/lib/admin-modules";

import AdminPageHeader from "./AdminPageHeader";

import AdminDataTable, {
  type AdminRow,
  type AdminColumn,
} from "./AdminDataTable";

import StatCard from "./StatCard";

interface AdminModulePageProps {
  module: AdminModuleKey;
}

async function ModuleContent({
  module,
}: AdminModulePageProps) {
  const { supabase } = await requireAdmin();

  const config = adminModules[module];

  const columns: AdminColumn[] = config.columns;

  const {
    data,
    count,
    error,
  } = await supabase
    .from(config.table)
    .select("*", {
      count: "exact",
    })
    .limit(1000);

  if (error) {
    console.error(
      `Admin module ${module}:`,
      error.message
    );

    return (
      <div className="space-y-8">
        <AdminPageHeader
          eyebrow={config.eyebrow}
          title={config.title}
          description={config.description}
        />

        <div
          role="alert"
          className="flex items-start gap-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-6"
        >
          <AlertCircle
            size={25}
            className="shrink-0 text-red-400"
          />

          <div>
            <h2 className="font-bold text-red-400">
              Gagal memuat data
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Periksa konfigurasi tabel, koneksi,
              dan kebijakan akses Supabase.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const sourceRows = (data ?? []) as AdminRow[];

  // Hanya kirim kolom yang diperlukan
  // ke komponen tabel pada browser.
  const rows: AdminRow[] = sourceRows.map(
    (source) => {
      const row: AdminRow = {
        id: source.id,
      };

      for (const column of columns) {
        const keys = [
          column.key,
          ...(column.aliases ?? []),
        ];

        for (const key of keys) {
          if (
            source[key] !== undefined &&
            source[key] !== null
          ) {
            row[column.key] = source[key];
            break;
          }
        }
      }

      return row;
    }
  );

  const total = count ?? rows.length;

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow={config.eyebrow}
        title={config.title}
        description={config.description}
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Data"
          value={total}
          description="Jumlah data dalam database"
          icon={Database}
          color="text-indigo-400"
        />

        <StatCard
          title="Data Dimuat"
          value={rows.length}
          description="Data tersedia dalam tabel"
          icon={ListChecks}
          color="text-sky-400"
        />

        <StatCard
          title="Status Database"
          value="Terhubung"
          description="Koneksi modul berhasil"
          icon={Activity}
          color="text-emerald-400"
        />
      </div>

      {total > rows.length && (
        <p className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-400">
          Tabel menampilkan {rows.length} dari {total} data.
          Pencarian saat ini hanya mencakup data yang dimuat.
        </p>
      )}

      <AdminDataTable
        title={config.tableTitle}
        columns={columns}
        rows={rows}
        emptyDescription={config.emptyDescription}
      />
    </div>
  );
}

export default function AdminModulePage({
  module,
}: AdminModulePageProps) {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-white/10 bg-[#10141f] p-10 text-center text-slate-400">
          Memuat data administrator...
        </div>
      }
    >
      <ModuleContent module={module} />
    </Suspense>
  );
}
