
import Link from "next/link";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export default function Logo({
  className = "",
  showTagline = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="AzizBrandEskom - Beranda"
      className={`inline-flex flex-col ${className}`}
    >
      <span className="whitespace-nowrap text-2xl font-extrabold tracking-tighter">
        <span className="text-white">
          AzizBrand
        </span>

        <span className="bg-linear-to-r from-indigo-400 via-sky-400 to-purple-400 bg-clip-text text-transparent">
          Eskom
        </span>

        <span className="text-indigo-500">
          .
        </span>
      </span>

      {showTagline && (
        <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em] text-slate-500">
          Creative & Technology Studio
        </span>
      )}
    </Link>
  );
}
