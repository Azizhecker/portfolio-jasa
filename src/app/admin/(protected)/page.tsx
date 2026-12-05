
import Link from "next/link";
import { Suspense } from "react";

import {
  Wallet,
  Receipt,
  ShoppingBag,
  Users,
  Layers,
  ImageIcon,
  Target,
  TrendingUp,
  ArrowUpRight,
  Inbox,
} from "lucide-react";

import StatCard from "@/components/admin/StatCard";
import { requireAdmin } from "@/lib/auth/admin";

function rupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

const statusLabels: Record<string, string> = {
  pending: "Menunggu",
  consultation: "Konsultasi",
  waiting_payment: "Menunggu Pembayaran",
  in_progress: "Pengerjaan",
  review: "Review",
  revision: "Revisi",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

async function DashboardContent() {
  const { supabase, profile } =
    await requireAdmin();

  const [
    paymentsResult,
    expensesResult,
    ordersResult,
    customersResult,
    servicesResult,
    projectsResult,
    goalsResult,
    recentOrdersResult,
  ] = await Promise.all([

    supabase
      .from("finance_ledger")
      .select("amount, payment_type", { count: "exact" })
      .eq("status", "verified"),

    supabase
      .from("expenses")
      .select("amount", { count: "exact" }),

    supabase
      .from("orders")
      .select("id", {
        count: "exact",
        head: true,
      }),

    supabase
      .from("customers")
      .select("id", {
        count: "exact",
        head: true,
      }),

    supabase
      .from("services")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq("is_active", true),

    supabase
      .from("projects")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq("is_published", true),

    supabase
      .from("financial_goals")
      .select("*")
      .eq("is_active", true)
      .order("created_at", {
        ascending: false,
      })
      .limit(1)
      .maybeSingle(),

    supabase
      .from("orders")
      .select(
        "id, order_number, project_title, total_price, status, created_at"
      )
      .order("created_at", {
        ascending: false,
      })
      .limit(5),
  ]);

  const results = [
    paymentsResult,
    expensesResult,
    ordersResult,
    customersResult,
    servicesResult,
    projectsResult,
    goalsResult,
    recentOrdersResult,
  ];

  if (results.some((result) => result.error)) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-400"
      >
        Gagal mengambil data dashboard.
        Periksa koneksi dan konfigurasi database.
      </div>
    );
  }

  const incomplete =
    (paymentsResult.count ?? 0) > (paymentsResult.data?.length ?? 0) ||
    (expensesResult.count ?? 0) > (expensesResult.data?.length ?? 0);

  const revenue = (
    paymentsResult.data ?? []
  ).reduce(
    (total, payment) =>
      total +
      (
        payment.payment_type === "refund"
          ? -Number(payment.amount)
          : Number(payment.amount)
      ),
    0
  );

  const expenses = (
    expensesResult.data ?? []
  ).reduce(
    (total, item) =>
      total + Number(item.amount),
    0
  );

  const netCash = revenue - expenses;

  const goal = goalsResult.data;

  const targetAmount = Number(
    goal?.target_amount ?? 0
  );

  const savedAmount = Number(
    goal?.saved_amount ?? 0
  );

  const progress =
    targetAmount > 0
      ? (savedAmount / targetAmount) * 100
      : 0;

  const recentOrders =
    recentOrdersResult.data ?? [];

  return (
    <div className="space-y-8">

      {/* PAGE HEADER */}
      <div>
        <p className="mb-3 text-xs font-semibold tracking-widest text-indigo-400">
          BUSINESS OVERVIEW
        </p>

        <h1 className="text-3xl font-extrabold md:text-4xl">
          Dashboard Overview
        </h1>

        <p className="mt-3 text-slate-400">
          Selamat datang kembali, {profile.full_name}.
          Pantau perkembangan bisnis Anda.
        </p>
      </div>

      {/* STATISTICS */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

        <StatCard
          title="Penerimaan Bersih"
          value={incomplete ? "Data belum lengkap" : rupiah(revenue)}
          description="Pembayaran terverifikasi dikurangi refund"
          icon={Wallet}
          color="text-emerald-400"
        />

        <StatCard
          title="Total Pengeluaran"
          value={incomplete ? "Data belum lengkap" : rupiah(expenses)}
          description="Seluruh pengeluaran tercatat"
          icon={Receipt}
          color="text-red-400"
        />

        <StatCard
          title="Arus Kas Bersih"
          value={incomplete ? "Data belum lengkap" : rupiah(netCash)}
          description="Penerimaan dikurangi pengeluaran"
          icon={TrendingUp}
          color={
            netCash >= 0
              ? "text-emerald-400"
              : "text-red-400"
          }
        />

        <StatCard
          title="Total Pesanan"
          value={ordersResult.count ?? 0}
          description="Seluruh pesanan masuk"
          icon={ShoppingBag}
        />

        <StatCard
          title="Total Pelanggan"
          value={customersResult.count ?? 0}
          description="Pelanggan terdaftar"
          icon={Users}
          color="text-sky-400"
        />

        <StatCard
          title="Layanan Aktif"
          value={servicesResult.count ?? 0}
          description="Layanan yang tersedia"
          icon={Layers}
          color="text-purple-400"
        />

        <StatCard
          title="Portofolio"
          value={projectsResult.count ?? 0}
          description="Proyek yang dipublikasikan"
          icon={ImageIcon}
          color="text-amber-400"
        />

      </div>

      {/* FINANCIAL GOAL */}
      <section className="rounded-3xl border border-indigo-500/20 bg-linear-to-br from-indigo-950/50 to-[#10141f] p-7">

        <div className="mb-6 flex items-center gap-4">

          <div className="rounded-xl bg-indigo-500/15 p-4 text-indigo-400">
            <Target size={28} />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Target Tabungan
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {goal?.title ??
                "Belum ada target aktif"}
            </p>
          </div>

        </div>

        <p className="text-3xl font-extrabold md:text-4xl">
          {rupiah(targetAmount)}
        </p>

        <div className="mb-3 mt-7 flex flex-wrap justify-between gap-2 text-sm">

          <span className="text-slate-400">
            Terkumpul: {rupiah(savedAmount)}
          </span>

          <span className="font-semibold text-indigo-400">
            {progress.toFixed(1)}%
          </span>

        </div>

        <div className="h-3 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-linear-to-r from-indigo-500 to-sky-400"
            style={{
              width: `${Math.min(
                100,
                Math.max(0, progress)
              )}%`,
            }}
          />
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">

          <div>
            <p className="text-xs text-slate-500">
              Sisa Target
            </p>

            <p className="mt-2 font-bold">
              {rupiah(
                Math.max(
                  0,
                  targetAmount - savedAmount
                )
              )}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Target Penyelesaian
            </p>

            <p className="mt-2 font-bold">
              {goal?.target_date ?? "-"}
            </p>
          </div>

        </div>

      </section>

      {/* QUICK ACTIONS */}
      <section className="rounded-2xl border border-white/10 bg-[#10141f] p-6">

        <h2 className="mb-5 text-xl font-bold">
          Akses Cepat
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">

          <Link
            href="/admin/services"
            className="flex items-center justify-between rounded-xl border border-white/10 p-5 hover:border-indigo-500"
          >
            <div>
              <p className="font-semibold">
                Kelola Layanan
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Lihat dan edit layanan
              </p>
            </div>

            <ArrowUpRight
              className="text-indigo-400"
            />
          </Link>

          <Link
            href="/admin/services/new"
            className="flex items-center justify-between rounded-xl border border-white/10 p-5 hover:border-indigo-500"
          >
            <div>
              <p className="font-semibold">
                Tambah Layanan
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Buat penawaran jasa baru
              </p>
            </div>

            <ArrowUpRight
              className="text-indigo-400"
            />
          </Link>

        </div>

      </section>

      {/* RECENT ORDERS */}
      <section className="rounded-2xl border border-white/10 bg-[#10141f] p-6">

        <h2 className="mb-6 text-xl font-bold">
          Pesanan Terbaru
        </h2>

        {recentOrders.length === 0 ? (

          <div className="flex flex-col items-center py-14 text-slate-500">

            <Inbox
              size={48}
              className="mb-4"
            />

            <p className="font-semibold">
              Belum ada pesanan
            </p>

            <p className="mt-2 text-sm">
              Pesanan akan muncul di sini.
            </p>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full min-w-150 text-left text-sm">

              <thead className="border-b border-white/10 text-slate-400">
                <tr>
                  <th className="p-4">Order</th>
                  <th className="p-4">Proyek</th>
                  <th className="p-4">Harga</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-white/5"
                  >
                    <td className="p-4">
                      ABE-{String(
                        order.order_number
                      ).padStart(5, "0")}
                    </td>

                    <td className="p-4">
                      {order.project_title}
                    </td>

                    <td className="p-4">
                      {rupiah(
                        Number(order.total_price)
                      )}
                    </td>

                    <td className="p-4 text-indigo-400">
                      {statusLabels[order.status] ??
                        order.status}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>

        )}

      </section>

    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <p className="text-slate-400">
          Memuat data bisnis...
        </p>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
