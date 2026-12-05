
"use client";

import {
  AlertTriangle,
  LoaderCircle,
  Trash2,
} from "lucide-react";

import type {
  AdminPackage,
} from "@/types/admin-package";

interface DeletePackageDialogProps {
  item: AdminPackage;
  busy: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeletePackageDialog({
  item,
  busy,
  onClose,
  onConfirm,
}: DeletePackageDialogProps) {
  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-package-title"
      aria-describedby="delete-package-description"
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#10141f] p-7 shadow-2xl">
        <div className="mb-5 inline-flex rounded-2xl bg-red-500/10 p-4">
          <AlertTriangle
            size={32}
            className="text-red-400"
          />
        </div>

        <h2
          id="delete-package-title"
          className="text-xl font-bold"
        >
          Hapus Paket Harga?
        </h2>

        <p
          id="delete-package-description"
          className="mt-4 text-sm leading-relaxed text-slate-400"
        >
          Anda akan menghapus paket{" "}
          <strong className="text-white">
            {item.title}
          </strong>
          . Tindakan ini tidak dapat dibatalkan.
        </p>

        <div className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-400">
          Paket yang sudah digunakan dalam pesanan
          tidak dapat dihapus. Gunakan fitur
          nonaktifkan untuk mempertahankan riwayat
          transaksi.
        </div>

        <div className="mt-7 flex justify-end gap-3">
          <button
            type="button"
            autoFocus
            disabled={busy}
            onClick={onClose}
            className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-300 hover:bg-white/5"
          >
            Batal
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50"
          >
            {busy ? (
              <LoaderCircle
                size={17}
                className="animate-spin"
              />
            ) : (
              <Trash2 size={17} />
            )}

            {busy
              ? "Menghapus..."
              : "Hapus Paket"}
          </button>
        </div>
      </div>
    </div>
  );
}
