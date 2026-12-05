
"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { requireAdmin } from "@/lib/auth/admin";

import type {
  PackageInput,
  PackageActionResult,
} from "@/types/admin-package";

const packageSchema = z.object({
  service_id: z.number().int().positive().max(Number.MAX_SAFE_INTEGER),

  name: z.enum([
    "Basic",
    "Standard",
    "Premium",
  ]),

  title: z.string().trim().min(3).max(150),

  price: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),

  description: z.string().trim().min(5).max(5000),

  duration: z.string().trim().min(1).max(100),

  features: z.array(
    z.string().trim().min(1).max(500)
  ).min(1).max(50),

  popular: z.boolean(),

  is_active: z.boolean(),
});

function refreshPages() {
  revalidatePath("/admin");
  revalidatePath("/admin/packages");
  revalidatePath("/admin/services");
  revalidatePath("/services");
  revalidatePath("/services/[slug]", "page");
  revalidatePath("/pricing");
  revalidatePath("/about");
  revalidatePath("/order");
  revalidatePath("/");
}

function databaseMessage(code?: string) {
  switch (code) {
    case "23505":
      return "Level paket tersebut sudah tersedia pada layanan ini.";

    case "23503":
      return "Data masih memiliki relasi dengan pesanan atau layanan lain.";

    case "23514":
      return "Data tidak memenuhi aturan database.";

    case "42501":
      return "Anda tidak memiliki izin melakukan perubahan.";

    default:
      return "Operasi database gagal. Silakan coba kembali.";
  }
}

export async function createPackage(
  input: PackageInput
): Promise<PackageActionResult> {
  const { supabase } = await requireAdmin();

  const parsed = packageSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Periksa kembali kelengkapan data paket.",
    };
  }

  const payload = parsed.data;

  const { data: service, error: serviceError } =
    await supabase
      .from("services")
      .select("id")
      .eq("id", payload.service_id)
      .maybeSingle();

  if (serviceError || !service) {
    return {
      success: false,
      message: "Layanan tidak ditemukan.",
    };
  }

  const id = randomUUID();

  const { error } = await supabase
    .from("service_packages")
    .insert({
      id,
      ...payload,
    });

  if (error) {
    console.error("Create package:", error.message);

    return {
      success: false,
      message: databaseMessage(error.code),
    };
  }

  refreshPages();

  return {
    success: true,
    message: "Paket harga berhasil ditambahkan.",
  };
}

export async function updatePackage(
  id: string,
  input: PackageInput
): Promise<PackageActionResult> {
  const { supabase } = await requireAdmin();

  if (typeof id !== "string" || !id.trim()) {
    return {
      success: false,
      message: "ID paket tidak valid.",
    };
  }

  const parsed = packageSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Periksa kembali data paket.",
    };
  }

  const { data: existing, error: existingError } =
    await supabase
      .from("service_packages")
      .select("id, service_id")
      .eq("id", id)
      .maybeSingle();

  if (existingError || !existing) {
    return {
      success: false,
      message: "Paket tidak ditemukan.",
    };
  }

  if (existing.service_id !== parsed.data.service_id) {
    return {
      success: false,
      message: "Layanan pada paket yang sudah dibuat tidak dapat dipindahkan.",
    };
  }

  const { data, error } = await supabase
    .from("service_packages")
    .update({
      ...parsed.data,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error || !data) {
    console.error("Update package:", error?.message);

    return {
      success: false,
      message: error
        ? databaseMessage(error.code)
        : "Paket tidak ditemukan.",
    };
  }

  refreshPages();

  return {
    success: true,
    message: "Paket harga berhasil diperbarui.",
  };
}

export async function togglePackageStatus(
  id: string,
  isActive: boolean
): Promise<PackageActionResult> {
  const { supabase } = await requireAdmin();

  if (
    typeof id !== "string" ||
    !id.trim() ||
    typeof isActive !== "boolean"
  ) {
    return {
      success: false,
      message: "Permintaan tidak valid.",
    };
  }

  const { data, error } = await supabase
    .from("service_packages")
    .update({
      is_active: isActive,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error || !data) {
    return {
      success: false,
      message: error
        ? databaseMessage(error.code)
        : "Paket tidak ditemukan.",
    };
  }

  refreshPages();

  return {
    success: true,
    message: isActive
      ? "Paket berhasil diaktifkan."
      : "Paket berhasil dinonaktifkan.",
  };
}

export async function deletePackage(
  id: string
): Promise<PackageActionResult> {
  const { supabase } = await requireAdmin();

  if (typeof id !== "string" || !id.trim()) {
    return {
      success: false,
      message: "ID paket tidak valid.",
    };
  }

  const { count, error: checkError } =
    await supabase
      .from("orders")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq("package_id", id);

  if (checkError) {
    return {
      success: false,
      message: "Gagal memeriksa riwayat pesanan.",
    };
  }

  if ((count ?? 0) > 0) {
    return {
      success: false,
      message:
        "Paket sudah digunakan dalam pesanan. Nonaktifkan paket sebagai pengganti penghapusan.",
    };
  }

  const { data, error } = await supabase
    .from("service_packages")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error || !data) {
    return {
      success: false,
      message: error
        ? databaseMessage(error.code)
        : "Paket tidak ditemukan.",
    };
  }

  refreshPages();

  return {
    success: true,
    message: "Paket harga berhasil dihapus.",
  };
}
