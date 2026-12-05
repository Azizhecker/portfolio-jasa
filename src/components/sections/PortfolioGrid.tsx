
"use client";

import { useState } from "react";
import { Search, FolderOpen } from "lucide-react";

import type {Project} from "@/types/project";
import ProjectCard from "@/components/ui/ProjectCard";

export default function PortfolioGrid({projects}:{projects:Project[]}) {
 const projectCategories=["Semua",...new Set(projects.map(p=>p.category))];
  const [category, setCategory] = useState("Semua");
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      category === "Semua" ||
      project.category === category;

    const matchesSearch = [
      project.title,
      project.description,
      project.category,
      ...project.technologies,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase().trim());

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="px-6 pb-24">
      <div className="mx-auto max-w-7xl">

        <div className="relative mx-auto mb-8 max-w-xl">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="search"
            aria-label="Cari proyek"
            placeholder="Cari proyek atau teknologi..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#10141f] py-4 pl-12 pr-4 text-sm outline-none focus:border-indigo-500"
          />
        </div>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {projectCategories.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`rounded-full border px-5 py-2.5 text-sm transition ${
                category === item
                  ? "border-indigo-500 bg-indigo-600 text-white"
                  : "border-white/10 text-slate-400 hover:border-indigo-500"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-slate-400">
            Menampilkan {filteredProjects.length} proyek
          </p>

          {(category !== "Semua" || search) && (
            <button
              type="button"
              onClick={() => {
                setCategory("Semua");
                setSearch("");
              }}
              className="text-sm text-indigo-400 hover:text-indigo-300"
            >
              Reset Filter
            </button>
          )}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-3xl border border-white/10 py-20 text-center">
            <FolderOpen
              size={48}
              className="mb-5 text-slate-500"
            />

            <h3 className="text-xl font-semibold">
              Proyek tidak ditemukan
            </h3>

            <p className="mt-3 text-sm text-slate-400">
              Coba gunakan kata kunci atau kategori lainnya.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
