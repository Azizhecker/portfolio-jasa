
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import ProjectCard from "@/components/ui/ProjectCard";
import {getProjects} from "@/lib/public-business";
import {Suspense} from "react";

async function Content() {
 const featuredProjects=(await getProjects()).filter(p=>p.featured);
  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-y border-white/5 bg-[#0b0e17] px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-sm font-semibold tracking-widest text-indigo-400">
              SELECTED WORKS
            </p>

            <h2 className="text-4xl font-extrabold md:text-5xl">
              Karya yang
              <span className="gradient-text">
                {" "}Berbicara.
              </span>
            </h2>

            <p className="mt-5 max-w-xl leading-relaxed text-slate-400">
              Beberapa proyek pilihan yang menggabungkan
              kreativitas, teknologi, dan solusi digital.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex w-fit items-center gap-3 rounded-xl border border-white/10 px-5 py-3.5 text-sm font-semibold transition hover:border-indigo-500 hover:bg-indigo-500/10"
          >
            Semua Portofolio
            <ArrowUpRight size={18} />
          </Link>

        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.slice(0, 6).map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 font-semibold transition hover:bg-indigo-500"
          >
            Eksplorasi Semua Proyek
            <ArrowUpRight size={20} />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default function Portfolio(){return <Suspense fallback={<p>Memuat portofolio...</p>}><Content/></Suspense>}
