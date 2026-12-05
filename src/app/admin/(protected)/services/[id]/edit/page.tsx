
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { ArrowLeft } from "lucide-react";

import ServiceForm from
  "@/components/admin/ServiceForm";

import { requireAdmin } from "@/lib/auth/admin";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

async function EditServiceContent({
  params,
}: PageProps) {
  const { supabase } =
    await requireAdmin();

  const { id } = await params;

  const serviceId = Number(id);

  if (
    !Number.isSafeInteger(serviceId) ||
    serviceId <= 0
  ) {
    notFound();
  }

  const {
    data: service,
    error,
  } = await supabase
    .from("services")
    .select("*")
    .eq("id", serviceId)
    .maybeSingle();

  if (error) {
    return (
      <p className="text-red-400">
        Gagal mengambil data layanan.
      </p>
    );
  }

  if (!service) {
    notFound();
  }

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
          Edit Layanan
        </h1>

        <p className="mt-3 text-slate-400">
          Perbarui informasi {service.title}.
        </p>

      </div>

      <ServiceForm service={service} />

    </div>
  );
}

export default function EditServicePage({
  params,
}: PageProps) {
  return (
    <Suspense
      fallback={
        <p>Memuat layanan...</p>
      }
    >
      <EditServiceContent params={params} />
    </Suspense>
  );
}
