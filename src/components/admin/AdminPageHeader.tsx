
import type { ReactNode } from "react";

interface AdminPageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export default function AdminPageHeader({
  eyebrow = "BUSINESS MANAGEMENT",
  title,
  description,
  children,
}: AdminPageHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-5">
      <div>
        <p className="mb-3 text-xs font-semibold tracking-widest text-indigo-400">
          {eyebrow}
        </p>

        <h1 className="text-3xl font-extrabold md:text-4xl">
          {title}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-400 md:text-base">
          {description}
        </p>
      </div>

      {children && (
        <div className="flex flex-wrap items-center gap-3">
          {children}
        </div>
      )}
    </div>
  );
}
