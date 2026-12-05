
"use client";

import {
  useState,
  useTransition,
} from "react";

import { useRouter } from "next/navigation";

import {
  Package,
  Plus,
  CheckCircle2,
  XCircle,
  Star,
  X,
} from "lucide-react";

import AdminPageHeader from "../AdminPageHeader";

import PackageForm from "./PackageForm";
import PackageTable from "./PackageTable";
import DeletePackageDialog from "./DeletePackageDialog";

import {
  createPackage,
  updatePackage,
  deletePackage,
  togglePackageStatus,
} from "@/app/admin/(protected)/packages/actions";

import type {
  AdminPackage,
  AdminServiceOption,
  PackageInput,
  PackageActionResult,
} from "@/types/admin-package";

interface PackageManagerProps {
  packages: AdminPackage[];
  services: AdminServiceOption[];
}

export default function PackageManager({
  packages,
  services,
}: PackageManagerProps) {
  const router = useRouter();

  const [busy, startTransition] =
    useTransition();

  const [showForm, setShowForm] =
    useState(false);

  const [editing, setEditing] =
    useState<AdminPackage | null>(null);

  const [deleting, setDeleting] =
    useState<AdminPackage | null>(null);

  const [notice, setNotice] =
    useState<PackageActionResult | null>(
      null
    );

  const stats = [
    {
      title: "Total Paket",
      value: packages.length,
      icon: Package,
      color: "text-indigo-400",
      background: "bg-indigo-500/10",
    },
    {
      title: "Paket Aktif",
      value: packages.filter(
        (item) => item.is_active
      ).length,
      icon: CheckCircle2,
      color: "text-emerald-400",
      background: "bg-emerald-500/10",
    },
    {
      title: "Paket Nonaktif",
      value: packages.filter(
        (item) => !item.is_active
      ).length,
      icon: XCircle,
      color: "text-red-400",
      background: "bg-red-500/10",
    },
    {
      title: "Paket Rekomendasi",
      value: packages.filter(
        (item) => item.popular
      ).length,
      icon: Star,
      color: "text-amber-400",
      background: "bg-amber-500/10",
    },
  ];

  function openCreate() {
    setNotice(null);
    setEditing(null);
    setShowForm(true);
  }

  function openEdit(item: AdminPackage) {
    setNotice(null);
    setEditing(item);
    setShowForm(true);
  }

  function closeForm() {
    if (busy) return;

    setShowForm(false);
    setEditing(null);
  }

  function runAction(
    action: () => Promise<PackageActionResult>,
    onSuccess?: () => void
  ) {
    setNotice(null);

    startTransition(async () => {
      try {
        const result = await action();

        setNotice(result);

        if (result.success) {
          onSuccess?.();
          router.refresh();
        }
      } catch (error) {
        console.error(error);

        setNotice({
          success: false,
          message:
            "Permintaan gagal. Periksa koneksi atau login kembali.",
        });
      }
    });
  }

  async function handleSave(
    input: PackageInput
  ) {
    runAction(
      () =>
        editing
          ? updatePackage(editing.id, input)
          : createPackage(input),
      () => {
        setShowForm(false);
        setEditing(null);
      }
    );
  }

  function handleDelete() {
    if (!deleting) return;

    const id = deleting.id;

    runAction(
      () => deletePackage(id),
      () => setDeleting(null)
    );
  }

  function handleToggle(item: AdminPackage) {
    runAction(() =>
      togglePackageStatus(
        item.id,
        !item.is_active
      )
    );
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="PACKAGE MANAGEMENT"
        title="Manajemen Paket Harga"
        description="Kelola harga, durasi, fitur, rekomendasi, dan status paket layanan AzizBrandEskom."
      >
        <button
          type="button"
          onClick={openCreate}
          disabled={busy || !services.length}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50"
        >
          <Plus size={20} />
          Tambah Paket
        </button>
      </AdminPageHeader>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <section
              key={stat.title}
              className="rounded-2xl border border-white/10 bg-[#10141f] p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-slate-400">
                  {stat.title}
                </p>

                <div
                  className={`rounded-xl p-3 ${stat.background}`}
                >
                  <Icon
                    size={23}
                    className={stat.color}
                  />
                </div>
              </div>

              <p className="mt-5 text-3xl font-extrabold">
                {stat.value}
              </p>
            </section>
          );
        })}
      </div>

      {notice && (
        <div
          role={notice.success ? "status" : "alert"}
          className={`flex items-start justify-between gap-4 rounded-xl border p-5 ${
            notice.success
              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
              : "border-red-500/20 bg-red-500/10 text-red-400"
          }`}
        >
          <div className="flex items-start gap-3">
            {notice.success ? (
              <CheckCircle2
                size={22}
                className="shrink-0"
              />
            ) : (
              <XCircle
                size={22}
                className="shrink-0"
              />
            )}

            <p className="text-sm">
              {notice.message}
            </p>
          </div>

          <button
            type="button"
            aria-label="Tutup notifikasi"
            onClick={() => setNotice(null)}
          >
            <X size={18} />
          </button>
        </div>
      )}

      {showForm && (
        <PackageForm
          key={editing?.id ?? "new"}
          services={services}
          initialData={editing}
          busy={busy}
          onClose={closeForm}
          onSubmit={handleSave}
        />
      )}

      <PackageTable
        packages={packages}
        services={services}
        busy={busy}
        onEdit={openEdit}
        onDelete={(item) => {
          setNotice(null);
          setDeleting(item);
        }}
        onToggle={handleToggle}
      />

      {deleting && (
        <>
          <DeletePackageDialog
            item={deleting}
            busy={busy}
            onClose={() => {
              if (!busy) {
                setDeleting(null);
              }
            }}
            onConfirm={handleDelete}
          />

          {notice && !notice.success && (
            <div
              role="alert"
              className="fixed bottom-5 left-5 right-5 z-110 rounded-xl border border-red-500/30 bg-[#30151c] p-4 text-sm text-red-300"
            >
              <div className="flex justify-between gap-3">
                <span>{notice.message}</span>

                <button
                  type="button"
                  onClick={() => setNotice(null)}
                  aria-label="Tutup pesan"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
