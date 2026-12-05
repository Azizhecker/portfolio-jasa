
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";

import {
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

import Logo from "@/components/ui/Logo";
import LoginForm from "@/components/admin/LoginForm";

import { getAdmin } from "@/lib/auth/admin";

export const metadata: Metadata = {
  title: "Login Administrator",
  robots: {
    index: false,
    follow: false,
  },
};

async function LoginContent() {
  const admin = await getAdmin();

  if (admin) {
    redirect("/admin");
  }

  return (
    <main className="grid-background flex min-h-screen items-center justify-center px-6 py-12">

      <div className="w-full max-w-md">

        <div className="mb-9 text-center">

          <div className="mb-6 inline-flex rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-5">
            <ShieldCheck
              size={38}
              className="text-indigo-400"
            />
          </div>

          <div className="flex justify-center">
            <Logo />
          </div>

          <p className="mt-4 text-xs tracking-widest text-slate-500">
            ADMINISTRATION PORTAL
          </p>

        </div>

        <div className="rounded-3xl border border-white/10 bg-[#10141f] p-8 shadow-2xl">

          <h1 className="text-3xl font-extrabold">
            Selamat Datang
          </h1>

          <p className="mb-8 mt-3 text-sm text-slate-400">
            Masuk untuk mengelola bisnis Anda.
          </p>

          <LoginForm />

        </div>

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
          >
            <ArrowLeft size={16} />
            Kembali ke Website
          </Link>
        </div>

      </div>

    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-slate-400">
          Memuat halaman login...
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
