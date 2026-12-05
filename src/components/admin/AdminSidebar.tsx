
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Layers,
  Package,
  ImageIcon,
  Users,
  ShoppingBag,
  Wallet,
  Receipt,
  ChartNoAxesCombined,
  MessageSquare,
  Settings,
  Globe,
  LogOut,
  X,
} from "lucide-react";

import Logo from "@/components/ui/Logo";

import { logout } from "@/app/admin/login/actions";

const navigationGroups = [
  {
    title: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
      },
    ],
  },

  {
    title: "CONTENT MANAGEMENT",
    items: [
      {
        name: "Layanan",
        href: "/admin/services",
        icon: Layers,
      },
      {
        name: "Paket Harga",
        href: "/admin/packages",
        icon: Package,
      },
      {
        name: "Portofolio",
        href: "/admin/projects",
        icon: ImageIcon,
      },
    ],
  },

  {
    title: "BUSINESS MANAGEMENT",
    items: [
      {
        name: "Pelanggan",
        href: "/admin/customers",
        icon: Users,
      },
      {
        name: "Pesanan",
        href: "/admin/orders",
        icon: ShoppingBag,
      },
      {
        name: "File Proyek & Revisi",
        href: "/admin/delivery",
        icon: MessageSquare,
      },
      {
        name: "Pembayaran",
        href: "/admin/payments",
        icon: Wallet,
      },
    ],
  },

  {
    title: "FINANCIAL MANAGEMENT",
    items: [
      {
        name: "Pengeluaran",
        href: "/admin/expenses",
        icon: Receipt,
      },
      {
        name: "Keuangan",
        href: "/admin/finance",
        icon: ChartNoAxesCombined,
      },
    ],
  },

  {
    title: "SYSTEM",
    items: [
      {
        name: "Testimoni",
        href: "/admin/testimonials",
        icon: MessageSquare,
      },
      {
        name: "Pengaturan",
        href: "/admin/settings",
        icon: Settings,
      },
    ],
  },
];

interface SidebarProps {
  onClose: () => void;
}

export default function AdminSidebar({
  onClose,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col border-r border-white/10 bg-[#10141f]">
      {/* LOGO */}
      <div className="flex shrink-0 items-center justify-between border-b border-white/5 p-6">
        <div>
          <Logo />

          <p className="mt-2 text-xs text-slate-500">
            Business Management
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup menu"
          className="text-slate-400 lg:hidden"
        >
          <X size={22} />
        </button>
      </div>

      {/* NAVIGATION */}
      <nav className="min-h-0 flex-1 overflow-y-auto p-4">
        <div className="space-y-6">
          {navigationGroups.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-[10px] font-semibold tracking-widest text-slate-500">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const active =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname === item.href ||
                        pathname.startsWith(
                          `${item.href}/`
                        );

                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      aria-current={
                        active
                          ? "page"
                          : undefined
                      }
                      className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                        active
                          ? "bg-indigo-500/15 text-indigo-300"
                          : "text-slate-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon
                        size={19}
                        className="shrink-0"
                      />

                      <span className="flex-1">
                        {item.name}
                      </span>

                      {active && (
                        <span className="h-2 w-2 rounded-full bg-indigo-400" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>

      {/* FOOTER */}
      <div className="shrink-0 space-y-2 border-t border-white/5 p-4">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 hover:bg-white/5 hover:text-white"
        >
          <Globe size={19} />
          Lihat Website
        </Link>

        <form action={logout}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-400 hover:bg-red-500/10"
          >
            <LogOut size={19} />
            Keluar
          </button>
        </form>

        <p className="pt-2 text-center text-[10px] text-slate-600">
          AzizBrandEskom Admin Panel
        </p>
      </div>
    </div>
  );
}
