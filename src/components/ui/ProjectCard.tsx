
import Link from "next/link";
import Image from "next/image";

import {
  ArrowUpRight,
  Code2,
  Palette,
  Layers,
  ChartNoAxesCombined,
  BrainCircuit,
  Video,
} from "lucide-react";

import type { Project } from "@/types/project";

const categoryStyles = {
  Website: {
    icon: Code2,
    color: "from-indigo-600/30 to-blue-600/10",
  },
  "Desain Grafis": {
    icon: Palette,
    color: "from-purple-600/30 to-pink-600/10",
  },
  "UI/UX": {
    icon: Layers,
    color: "from-pink-600/30 to-purple-600/10",
  },
  "Data Science": {
    icon: ChartNoAxesCombined,
    color: "from-cyan-600/30 to-blue-600/10",
  },
  "Machine Learning": {
    icon: BrainCircuit,
    color: "from-emerald-600/30 to-cyan-600/10",
  },
  Multimedia: {
    icon: Video,
    color: "from-orange-600/30 to-red-600/10",
  },
};

export default function ProjectCard({
  project,
}: {
  project: Project;
}) {
  const style = categoryStyles[project.category];
  const Icon = style.icon;

  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#10141f] transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50"
    >
      <div
        className={`relative flex aspect-video items-center justify-center overflow-hidden bg-linear-to-br ${style.color}`}
      >
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center gap-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              <Icon size={48} className="text-white/80" />
            </div>

            <span className="text-xs uppercase tracking-widest text-white/50">
              {project.category}
            </span>
          </div>
        )}

        <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-xs text-white backdrop-blur-md">
          {project.year}
        </div>

        <div className="absolute right-4 top-4 rounded-full bg-black/60 p-3 text-white backdrop-blur-md transition group-hover:bg-indigo-600">
          <ArrowUpRight size={20} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-indigo-400">
          {project.category}
        </p>

        <h3 className="text-xl font-bold transition group-hover:text-indigo-400">
          {project.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-sm font-medium">
          <span>Lihat Detail Proyek</span>

          <ArrowUpRight
            size={18}
            className="text-indigo-400"
          />
        </div>
      </div>
    </Link>
  );
}
