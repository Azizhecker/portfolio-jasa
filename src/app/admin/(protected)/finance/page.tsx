import BusinessPage from "@/components/admin/BusinessPage";

import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";

import {
  Wallet,
  Receipt,
  TrendingUp,
  Target,
  PiggyBank,
  ArrowUpRight,
} from "lucide-react";

import { requireAdmin } from "@/lib/auth/admin";

import AdminPageHeader from "@/components/admin/AdminPageHeader";
import StatCard from "@/components/admin/StatCard";

export const metadata: Metadata = {
  title: "Manajemen Keuangan",
};

function rupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

async function FinanceContent() {
  const { supabase } = await requireAdmin();

  const [
    payments,
    expenses,
    goalResult,
  ] = await Promise.all([
    supabase
      .from("finance_ledger")
      .select("amount, payment_type", {
        count: "exact",
      })
      .eq("status", "verified")
      .limit(1000),

    supabase
      .from("expenses")
      .select("amount", {
        count: "exact",
      })
      .limit(1000),

    supabase
      .from("financial_goals")
      .select("*")
      .eq("is_active", true)
      .order("created_at", {
        ascending: false,
      })
      .limit(1)
      .maybeSingle(),
  ]);

  if (
    payments.error ||
    expenses.error ||
    goalResult.error
  ) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Manajemen Keuangan"
          description="Pantau kondisi keuangan bisnis."
        />

        <p className="rounded-xl bg-red-500/10 p-5 text-red-400">
          Gagal mengambil data keuangan.
          Periksa konfigurasi Supabase.
        </p>
      </div>
    );
  }

  const paymentRows = payments.data ?? [];
  const expenseRows = expenses.data ?? [];

  const incomplete =
    (payments.count ?? 0) > paymentRows.length ||
    (expenses.count ?? 0) > expenseRows.length;

  const income = paymentRows.reduce(
    (total, item) =>
      total +
      (
        item.payment_type === "refund"
          ? -Number(item.amount)
          : Number(item.amount)
      ),
    0
  );

  const totalExpenses = expenseRows.reduce(
    (total, item) =>
      total + Number(item.amount),
    0
  );

  const netCash = income - totalExpenses;

  const goal = goalResult.data;

  const target = Number(
    goal?.target_amount ?? 0
  );

  const saved = Number(
    goal?.saved_amount ?? 0
  );

  const remaining = Math.max(
    0,
    target - saved
  );

  const progress =
    target > 0
      ? (saved / target) * 100
      : 0;

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="FINANCIAL MANAGEMENT"
        title="Manajemen Keuangan"
        description="Pantau penerimaan, pengeluaran, arus kas, dan target tabungan AzizBrandEskom."
      />

      {incomplete && (
        <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-5 text-sm text-amber-400">
          Jumlah transaksi melebihi batas data
          yang dimuat. Ringkasan keuangan
          sementara tidak ditampilkan agar
          nominal tidak menyesatkan.
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Penerimaan Bersih"
          value={
            incomplete ? "-" : rupiah(income)
          }
          description="Pembayaran terverifikasi dikurangi refund"
          icon={Wallet}
          color="text-emerald-400"
        />

        <StatCard
          title="Total Pengeluaran"
          value={
            incomplete
              ? "-"
              : rupiah(totalExpenses)
          }
          description="Pengeluaran tercatat"
          icon={Receipt}
          color="text-red-400"
        />

        <StatCard
          title="Arus Kas Bersih"
          value={
            incomplete ? "-" : rupiah(netCash)
          }
          description="Penerimaan dikurangi pengeluaran"
          icon={TrendingUp}
          color={
            netCash >= 0
              ? "text-emerald-400"
              : "text-red-400"
          }
        />

        <StatCard
          title="Saldo Tabungan"
          value={rupiah(saved)}
          description="Saldo pada target finansial aktif"
          icon={PiggyBank}
          color="text-indigo-400"
        />
      </div>

      <section className="rounded-3xl border border-indigo-500/20 bg-linear-to-br from-indigo-950/50 to-[#10141f] p-7">
        <div className="mb-7 flex items-center gap-4">
          <div className="rounded-2xl bg-indigo-500/10 p-4">
            <Target
              size={30}
              className="text-indigo-400"
            />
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

        <p className="text-4xl font-extrabold">
          {rupiah(target)}
        </p>

        <div className="mb-3 mt-8 flex justify-between text-sm">
          <span className="text-slate-400">
            Terkumpul: {rupiah(saved)}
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

        <div className="mt-7 grid gap-5 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-500">
              Sisa Target
            </p>

            <p className="mt-2 font-bold">
              {rupiah(remaining)}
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

          <div>
            <p className="text-xs text-slate-500">
              Status
            </p>

            <p className="mt-2 font-bold text-indigo-400">
              {!goal
                ? "Belum Diatur"
                : progress >= 100
                  ? "Tercapai"
                  : "Dalam Proses"}
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#10141f] p-6">
        <h2 className="mb-6 text-xl font-bold">
          Akses Keuangan
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/admin/payments"
            className="flex items-center justify-between rounded-xl border border-white/10 p-5 hover:border-indigo-500"
          >
            <div>
              <Wallet
                className="mb-3 text-emerald-400"
              />

              <p className="font-semibold">
                Riwayat Pembayaran
              </p>

              <p className="mt-2 text-xs text-slate-500">
                Lihat penerimaan transaksi.
              </p>
            </div>

            <ArrowUpRight
              size={20}
              className="text-slate-500"
            />
          </Link>

          <Link
            href="/admin/expenses"
            className="flex items-center justify-between rounded-xl border border-white/10 p-5 hover:border-indigo-500"
          >
            <div>
              <Receipt
                className="mb-3 text-red-400"
              />

              <p className="font-semibold">
                Riwayat Pengeluaran
              </p>

              <p className="mt-2 text-xs text-slate-500">
                Lihat biaya operasional.
              </p>
            </div>

            <ArrowUpRight
              size={20}
              className="text-slate-500"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default function FinancePage() {
  return (
    <Suspense
      fallback={
        <p className="text-slate-400">
          Memuat informasi keuangan...
        </p>
      }
    >
      <FinanceContent />
<BusinessPage table="financial_goals"/>
    </Suspense>
  );
}
