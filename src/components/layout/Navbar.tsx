
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

import Logo from "@/components/ui/Logo";

const navigation = [
  {name:"Akun Saya",href:"/dashboard"},
  { name: "Beranda", href: "/" },
  { name: "Layanan", href: "/services" },
  { name: "Harga", href: "/pricing" },
  { name: "Portofolio", href: "/portfolio" },
  { name: "Tentang", href: "/about" },
  { name: "FAQ", href: "/faq" },
  { name: "Kontak", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#080b12]/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <Logo />

        <div className="hidden items-center gap-6 xl:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-slate-400 transition hover:text-white"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <Link
          href="/order"
          className="hidden items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold transition hover:bg-indigo-500 xl:flex"
        >
          Mulai Proyek
          <ArrowUpRight size={17} />
        </Link>

        <button
          type="button"
          aria-label="Buka atau tutup menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-white/10 p-2 xl:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

      </nav>

      {open && (
        <div className="space-y-5 border-t border-white/5 bg-[#10141f] p-6 xl:hidden">

          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block text-sm text-slate-300 hover:text-white"
            >
              {item.name}
            </Link>
          ))}

          <Link
            href="/order"
            onClick={() => setOpen(false)}
            className="block rounded-xl bg-indigo-600 p-4 text-center font-semibold"
          >
            Mulai Proyek
          </Link>

        </div>
      )}
    </header>
  );
}
