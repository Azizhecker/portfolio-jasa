
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";

import ServiceForm from
  "@/components/admin/ServiceForm";

import { requireAdmin } from "@/lib/auth/admin";

async function NewServiceContent() {
  await requireAdmin();

  return (
    <div className="mx-auto max-w-5xl space-y-8">

      <div>

        <Link
          href="/admin/services"
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Kembali ke Layanan
        </Link>

        <h1 className="text-3xl font-extrabold">
          Tambah Layanan
        </h1>

        <p className="mt-3 text-slate-400">
          Buat layanan digital baru untuk
          AzizBrandEskom.
        </p>

      </div>

      <ServiceForm />

    </div>
  );
}

export default function NewServicePage() {
  return (
    <Suspense
      fallback={
        <p>Memuat formulir...</p>
      }
    >
      <NewServiceContent />
    </Suspense>
  );
}
