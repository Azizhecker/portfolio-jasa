
import Link from "next/link";

import {
  Palette,
  PenTool,
  FileText,
  Video,
  Heart,
  Building2,
  Store,
  ChartNoAxesCombined,
  Code2,
  Smartphone,
  ArrowUpRight,
} from "lucide-react";

import type { Service } from "@/types/service";
import { formatRupiah } from "@/data/services";

const icons = {
  palette: Palette,
  "pen-tool": PenTool,
  "file-text": FileText,
  video: Video,
  heart: Heart,
  building: Building2,
  store: Store,
  chart: ChartNoAxesCombined,
  code: Code2,
  smartphone: Smartphone,
};

export default function ServiceCard({
  service,
}: {
  service: Service;
}) {
  const Icon =
    icons[service.icon as keyof typeof icons] || Code2;

  return (
    <article className="service-card flex h-full flex-col rounded-2xl p-7">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
        <Icon size={27} />
      </div>

      <p className="mb-2 text-xs font-medium text-indigo-400">
        {service.category}
      </p>

      <h3 className="text-xl font-bold">
        {service.title}
      </h3>

      <p className="mb-6 mt-3 flex-1 text-sm leading-relaxed text-slate-400">
        {service.description}
      </p>

      <div className="border-t border-white/10 pt-5">
        <p className="text-xs text-slate-500">
          Mulai dari
        </p>

        <p className="mt-2 text-2xl font-bold">
          {formatRupiah(service.minPrice)}
        </p>

        <p className="mt-1 text-xs text-slate-500">
          Hingga {formatRupiah(service.maxPrice)}
          {" / "}{service.unit}
        </p>
      </div>

      <Link
        href={`/services/${service.slug}`}
        className="mt-6 flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold transition hover:border-indigo-500 hover:bg-indigo-500/10"
      >
        Lihat Detail & Paket
        <ArrowUpRight size={18} />
      </Link>
    </article>
  );
}
