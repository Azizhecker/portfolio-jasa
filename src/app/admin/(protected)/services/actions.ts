
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth/admin";

interface ActionState {
  error: string;
}

function readServiceForm(formData: FormData) {
  return {
    title: String(
      formData.get("title") ?? ""
    ).trim(),

    slug: String(
      formData.get("slug") ?? ""
    ).trim().toLowerCase(),

    category: String(
      formData.get("category") ?? ""
    ).trim(),

    icon: String(
      formData.get("icon") ?? "code"
    ),

    description: String(
      formData.get("description") ?? ""
    ).trim(),

    overview: String(
      formData.get("overview") ?? ""
    ).trim(),

    benefits: String(
      formData.get("benefits") ?? ""
    )
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean),

    min_price: Number(
      formData.get("min_price")
    ),

    max_price: Number(
      formData.get("max_price")
    ),

    unit: String(
      formData.get("unit") ?? "proyek"
    ),

    sort_order: Number(
      formData.get("sort_order") ?? 0
    ),

    is_active:
      formData.get("is_active") === "on",
  };
}

function validateService(
  data: ReturnType<typeof readServiceForm>
) {
  if (
    !data.title ||
    !data.slug ||
    !data.category ||
    !data.description
  ) {
    return "Lengkapi seluruh kolom wajib.";
  }

  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(
      data.slug
    )
  ) {
    return "Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung.";
  }

  if (
    !Number.isSafeInteger(data.min_price) ||
    !Number.isSafeInteger(data.max_price) ||
    data.min_price < 0 ||
    data.max_price < data.min_price
  ) {
    return "Rentang harga tidak valid.";
  }

  if (
    !Number.isInteger(data.sort_order) ||
    data.sort_order < 0 ||
    data.sort_order > 2147483647
  ) {
    return "Urutan layanan tidak valid.";
  }

  if (
    !["proyek", "sesi", "bulan"].includes(
      data.unit
    )
  ) {
    return "Satuan harga tidak valid.";
  }

  if (
    ![
      "palette",
      "pen-tool",
      "file-text",
      "video",
      "heart",
      "building",
      "store",
      "chart",
      "code",
      "smartphone",
    ].includes(data.icon)
  ) {
    return "Ikon layanan tidak valid.";
  }

  return null;
}

function refreshPages() {
  revalidatePath("/admin");
  revalidatePath("/admin/services");
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/pricing");
  revalidatePath("/about");
  revalidatePath("/order");
  revalidatePath("/admin/packages");
  revalidatePath("/services/[slug]", "page");
}

export async function createService(
  previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const { supabase } =
    await requireAdmin();

  const data = readServiceForm(formData);

  const validationError =
    validateService(data);

  if (validationError) {
    return {
      error: validationError,
    };
  }

  const { error } = await supabase
    .from("services")
    .insert(data);

  if (error) {
    return {
      error:
        error.code === "23505"
          ? "Slug layanan sudah digunakan."
          : "Gagal menambahkan layanan.",
    };
  }

  refreshPages();

  redirect("/admin/services");
}

export async function updateService(
  previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const { supabase } =
    await requireAdmin();

  const id = Number(formData.get("id"));

  if (!Number.isSafeInteger(id) || id <= 0) {
    return {
      error: "ID layanan tidak valid.",
    };
  }

  const data = readServiceForm(formData);

  const validationError =
    validateService(data);

  if (validationError) {
    return {
      error: validationError,
    };
  }

  const {
    data: updated,
    error,
  } = await supabase
    .from("services")
    .update(data)
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error || !updated) {
    return {
      error:
        error?.code === "23505"
          ? "Slug layanan sudah digunakan."
          : "Gagal memperbarui layanan.",
    };
  }

  refreshPages();

  redirect("/admin/services");
}

export async function deleteService(
  previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const { supabase } =
    await requireAdmin();

  const id = Number(formData.get("id"));

  if (!Number.isSafeInteger(id) || id <= 0) {
    return {
      error: "ID layanan tidak valid.",
    };
  }

  const {
    count,
    error: projectError,
  } = await supabase
    .from("projects")
    .select("id", {
      count: "exact",
      head: true,
    })
    .eq("service_id", id);

  if (projectError) {
    return {
      error: "Gagal memeriksa relasi layanan.",
    };
  }

  if ((count ?? 0) > 0) {
    return {
      error:
        "Layanan terhubung dengan portofolio. Nonaktifkan layanan melalui menu Edit.",
    };
  }

  const {
    data: deleted,
    error,
  } = await supabase
    .from("services")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error || !deleted) {
    return {
      error:
        error?.code === "23503"
          ? "Layanan masih memiliki paket atau pesanan. Nonaktifkan layanan melalui menu Edit."
          : "Gagal menghapus layanan.",
    };
  }

  refreshPages();

  redirect("/admin/services");
}
