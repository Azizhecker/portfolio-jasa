
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  color?: string;
}

export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color = "text-indigo-400",
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#10141f] p-6">

      <div className="mb-5 flex items-center justify-between">

        <p className="text-sm text-slate-400">
          {title}
        </p>

        <div
          className={`rounded-xl bg-white/5 p-3 ${color}`}
        >
          <Icon size={22} />
        </div>

      </div>

      <p className="break-words text-2xl font-extrabold">
        {value}
      </p>

      <p className="mt-3 text-xs text-slate-500">
        {description}
      </p>

    </div>
  );
}
