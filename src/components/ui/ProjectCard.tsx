import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
export default function ProjectCard({project}:{project:Project}) {
 const cover=project.thumbnail || project.gallery[0];
 return <Link href={`/portfolio/${project.slug}`} className="group block overflow-hidden rounded-xl border border-white/10 bg-[#10141f] hover:border-indigo-500/60">
 <div className="relative aspect-video overflow-hidden bg-[#10141f]">
 {cover ? <img src={cover} alt={project.title} loading="lazy" className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.02]"/> : <div className="grid h-full place-items-center text-slate-400">{project.title}</div>}
 <span className="absolute right-3 top-3 rounded-full bg-black/70 p-2"><ArrowUpRight size={20}/></span></div>
 <div className="flex items-center justify-between gap-3 px-4 py-3"><h3 className="font-semibold">{project.title}</h3><span className="text-xs text-slate-400">{project.category}</span></div></Link>;
}
