
import "server-only";

import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function getAdmin() {
  // Pastikan autentikasi berjalan saat request,
  // bukan ketika Next.js melakukan prerender.
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return null;
  }

  const {
    data: profile,
    error: profileError,
  } = await supabase
    .from("profiles")
    .select("id, full_name, role, avatar_url")
    .eq("id", user.id)
    .eq("role", "admin")
    .maybeSingle();

  if (profileError || !profile) {
    return null;
  }

  return {
    user,
    profile,
    supabase,
  };
}

export async function requireAdmin() {
  const admin = await getAdmin();

  if (!admin) {
    redirect("/admin/login");
  }

  return admin;
}
