
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface LegalSection {
  title: string;
  paragraphs: string[];
}

interface LegalPageProps {
  title: string;
  subtitle: string;
  sections: LegalSection[];
}

export default function LegalPage({
  title,
  subtitle,
  sections,
}: LegalPageProps) {
  return (
    <main className="min-h-screen px-6 pb-24 pt-32">

      <div className="mx-auto max-w-4xl">

        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Kembali ke Beranda
        </Link>

        <h1 className="text-4xl font-extrabold md:text-5xl">
          {title}
        </h1>

        <p className="mt-5 leading-relaxed text-slate-400">
          {subtitle}
        </p>

        <div className="mt-12 space-y-6">

          {sections.map((section, index) => (
            <section
              key={section.title}
              className="rounded-2xl border border-white/10 bg-[#10141f] p-7 md:p-9"
            >
              <h2 className="mb-5 text-xl font-bold">
                <span className="mr-3 text-indigo-400">
                  {String(index + 1).padStart(2, "0")}.
                </span>

                {section.title}
              </h2>

              <div className="space-y-4">

                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-relaxed text-slate-400"
                  >
                    {paragraph}
                  </p>
                ))}

              </div>

            </section>
          ))}

        </div>

      </div>

    </main>
  );
}
