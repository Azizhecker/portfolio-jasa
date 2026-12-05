
"use client";

import { useState, type ReactNode } from "react";

import {
  Menu,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import Link from "next/link";
import {Bell} from "lucide-react";
import AdminSidebar from "./AdminSidebar";

interface AdminShellProps {
  children: ReactNode;
  name: string;
  email: string;
  unread?: number;
}

export default function AdminShell({
  children,
  name,
  email,
  unread = 0,
}: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (
    <div className="min-h-screen bg-[#080b12]">

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Tutup navigasi"
          onClick={() =>
            setSidebarOpen(false)
          }
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <AdminSidebar
          onClose={() =>
            setSidebarOpen(false)
          }
        />
      </aside>

      <div className="lg:pl-72">

        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-[#080b12]/95 px-5 backdrop-blur md:px-8">

          <div className="flex items-center gap-4">

            <button
              type="button"
              aria-label="Buka navigasi"
              onClick={() =>
                setSidebarOpen(true)
              }
              className="rounded-lg border border-white/10 p-2 lg:hidden"
            >
              <Menu size={23} />
            </button>

            <div>
              <p className="font-bold">
                Admin Panel
              </p>

              <p className="hidden text-xs text-slate-500 sm:block">
                AzizBrandEskom Management
              </p>
            </div>

          </div>

          <div className="flex items-center gap-4">

            <Link href="/admin/notifications" aria-label="Notifikasi" className="relative rounded-xl border border-white/10 p-3"><Bell size={21}/>{unread>0&&<span className="absolute -right-1 -top-1 rounded-full bg-red-600 px-1.5 text-xs">{unread}</span>}</Link>
            <div className="hidden items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400 md:flex">
              <ShieldCheck size={15} />
              Administrator
            </div>

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-400">
                <UserRound size={23} />
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold">
                  {name}
                </p>

                <p className="text-xs text-slate-500">
                  {email}
                </p>
              </div>

            </div>

          </div>

        </header>

        <main className="p-5 md:p-8">
          {children}
        </main>

      </div>

    </div>
  );
}
