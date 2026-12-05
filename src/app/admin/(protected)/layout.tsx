
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";

import AdminShell from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/auth/admin";

export const metadata: Metadata = {
  title: "Administrator",
  robots: {
    index: false,
    follow: false,
  },
};

async function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { user, profile, supabase } = await requireAdmin();

  const n=await supabase.rpc('abe_unread_notifications');
  return (
    <AdminShell unread={Number(n.data??0)}
      name={profile.full_name ?? "Administrator"}
      email={user.email ?? ""}
    >
      {children}
    </AdminShell>
  );
}

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-slate-400">
          Memeriksa akses administrator...
        </div>
      }
    >
      <ProtectedLayout>
        {children}
      </ProtectedLayout>
    </Suspense>
  );
}
