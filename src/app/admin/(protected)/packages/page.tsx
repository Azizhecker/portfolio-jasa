
import type { Metadata } from "next";
import { Suspense } from "react";

import { requireAdmin } from "@/lib/auth/admin";

import AdminPageHeader from "@/components/admin/AdminPageHeader";

import PackageManager from "@/components/admin/packages/PackageManager";

import type {
  AdminPackage,
  AdminServiceOption,
} from "@/types/admin-package";

export const metadata: Metadata = {
  title: "Manajemen Paket Harga",
};

async function PackagesContent() {
  const { supabase } = await requireAdmin();

  const [packageResult, serviceResult] =
    await Promise.all([
      supabase
        .from("service_packages")
        .select(
          "id, service_id, name, title, price, description, duration, features, popular, is_active, created_at, updated_at",
          { count: "exact" }
        )
        .order("service_id", {
          ascending: true,
        })
        .order("price", {
          ascending: true,
        })
        .limit(1000),

      supabase
        .from("services")
        .select(
          "id, title, slug, is_active",
          { count: "exact" }
        )
        .order("id", {
          ascending: true,
        })
        .limit(1000),
    ]);

  if (
    packageResult.error ||
    serviceResult.error
  ) {
    console.error(
      "Packages:",
      packageResult.error?.message
    );

    console.error(
      "Services:",
      serviceResult.error?.message
    );

    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Manajemen Paket Harga"
          description="Kelola seluruh paket layanan."
        />

        <div
          role="alert"
          className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-400"
        >
          Gagal mengambil data paket atau layanan.
          Periksa koneksi dan kebijakan akses
          Supabase.
        </div>
      </div>
    );
  }

  const packages =
    (packageResult.data ?? []) as AdminPackage[];

  const services =
    (serviceResult.data ?? []) as AdminServiceOption[];

  if (
    (packageResult.count ?? 0) > packages.length ||
    (serviceResult.count ?? 0) > services.length
  ) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Manajemen Paket Harga"
          description="Kelola seluruh paket layanan."
        />

        <p className="rounded-xl bg-amber-500/10 p-5 text-amber-400">
          Jumlah data melebihi batas pemuatan.
          Pagination server diperlukan sebelum
          pengelolaan dilanjutkan.
        </p>
      </div>
    );
  }

  return (
    <PackageManager
      packages={packages}
      services={services}
    />
  );
}

export default function PackagesPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-white/10 bg-[#10141f] p-10 text-center text-slate-400">
          Memuat paket harga...
        </div>
      }
    >
      <PackagesContent />
    </Suspense>
  );
}
