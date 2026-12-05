
import { Inbox } from "lucide-react";

interface AdminEmptyStateProps {
  title?: string;
  description?: string;
}

export default function AdminEmptyState({
  title = "Belum ada data",
  description = "Data akan ditampilkan ketika sudah tersedia.",
}: AdminEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
      <div className="mb-5 rounded-2xl border border-white/10 bg-white/5 p-5">
        <Inbox
          size={40}
          className="text-slate-500"
        />
      </div>

      <h3 className="text-lg font-bold">
        {title}
      </h3>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">
        {description}
      </p>
    </div>
  );
}
