
import Link from "next/link";
import {
  Check,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import type { ServicePackage } from "@/types/service";
import { formatRupiah } from "@/data/services";

interface PricingCardProps {
  plan: ServicePackage;
  serviceSlug: string;
  unit: string;
}

export default function PricingCard({
  plan,
  serviceSlug,
  unit,
}: PricingCardProps) {
  return (
    <article
      className={`relative flex h-full flex-col rounded-3xl border p-7 ${
        plan.popular
          ? "border-indigo-500 bg-indigo-950/30 shadow-xl shadow-indigo-500/10"
          : "border-white/10 bg-[#10141f]"
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-semibold">
          Paket Rekomendasi
        </div>
      )}

      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
        {plan.name}
      </p>

      <h3 className="mt-3 text-2xl font-bold">
        {plan.title}
      </h3>

      <p className="mt-3 min-h-12 text-sm leading-relaxed text-slate-400">
        {plan.description}
      </p>

      <div className="my-6">
        <p className="text-xs text-slate-500">
          Mulai dari
        </p>

        <p className="mt-2 text-3xl font-extrabold">
          {formatRupiah(plan.price)}
        </p>

        <p className="mt-2 text-sm text-slate-500">
          / {unit}
        </p>
      </div>

      <div className="mb-6 flex items-center gap-2 rounded-xl bg-white/5 p-3 text-sm text-slate-300">
        <Clock size={17} className="text-indigo-400" />
        {plan.duration}
      </div>

      <div className="mb-8 flex-1 space-y-4 border-t border-white/10 pt-6">
        {plan.features.map((feature) => (
          <div
            key={feature}
            className="flex items-start gap-3"
          >
            <Check
              size={18}
              className="mt-0.5 shrink-0 text-indigo-400"
            />

            <span className="text-sm text-slate-300">
              {feature}
            </span>
          </div>
        ))}
      </div>

      <Link
        href={`/order?service=${encodeURIComponent(serviceSlug)}&package=${encodeURIComponent(plan.id)}`}
        className={`flex items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-semibold transition ${
          plan.popular
            ? "bg-indigo-600 hover:bg-indigo-500"
            : "border border-white/15 hover:bg-white/5"
        }`}
      >
        Pilih Paket
        <ArrowUpRight size={17} />
      </Link>
    </article>
  );
}
