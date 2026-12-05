
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  UserRound,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProjectCard from "@/components/ui/ProjectCard";

import {getProjects} from "@/lib/public-business";
import {Suspense} from "react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
 const projects=await getProjects();

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return {
      title: "Proyek Tidak Ditemukan",
    };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

async function Content({
  params,
}: PageProps) {
  const { slug } = await params;
 const projects=await getProjects();

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  const relatedProjects = projects
    .filter(
      (item) =>
        item.category === project.category &&
        item.id !== project.id
    )
    .slice(0, 3);

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-20">

        <section className="grid-background px-6 py-20">
          <div className="mx-auto max-w-7xl">

            <Link
              href="/portfolio"
              className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
            >
              <ArrowLeft size={18} />
              Kembali ke Portofolio
            </Link>

            <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-indigo-400">
              {project.category}
            </p>

            <h1 className="gradient-text max-w-5xl text-4xl font-extrabold leading-tight md:text-7xl">
              {project.title}
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-slate-400">
              {project.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 font-semibold hover:bg-indigo-500"
                >
                  Live Demo
                  <ExternalLink size={18} />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-4 font-semibold hover:bg-white/5"
                >
                  <Code2 size={20} />
                  Source Code
                </a>
              )}

            </div>

          </div>
        </section>

        <section className="px-6">
          <div className="mx-auto max-w-7xl">

            <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-indigo-950 to-[#10141f]">

              {project.thumbnail ? (
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-contain"
                />
              ) : (
                <div className="px-6 text-center">
                  <Layers
                    size={64}
                    className="mx-auto mb-6 text-indigo-400"
                  />

                  <h2 className="text-2xl font-bold md:text-4xl">
                    {project.title}
                  </h2>

                  <p className="mt-4 text-sm text-slate-500">
                    Dokumentasi visual belum tersedia.
                  </p>
                </div>
              )}

            </div>

          </div>
        </section>

        <section className="px-6 py-20">
          <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[2fr_1fr]">

            <div>
              <h2 className="mb-6 text-3xl font-bold">
                Tentang Proyek
              </h2>

              <p className="text-lg leading-relaxed text-slate-400">
                {project.overview}
              </p>

              <h2 className="mb-7 mt-12 text-3xl font-bold">
                Ruang Lingkup Proyek
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-indigo-400"
                    />

                    <span className="text-sm text-slate-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <h2 className="mb-6 mt-12 text-3xl font-bold">
                Teknologi & Tools
              </h2>

              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 px-5 py-3 text-sm text-indigo-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>

            <aside className="rounded-3xl border border-white/10 bg-[#10141f] p-7 lg:sticky lg:top-28">

              <h3 className="mb-8 text-xl font-bold">
                Informasi Proyek
              </h3>

              <div className="space-y-7">

                <div className="flex items-start gap-4">
                  <CalendarDays
                    size={22}
                    className="text-indigo-400"
                  />

                  <div>
                    <p className="text-xs text-slate-500">
                      Tahun
                    </p>

                    <p className="mt-1 font-semibold">
                      {project.year}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <BriefcaseBusiness
                    size={22}
                    className="text-indigo-400"
                  />

                  <div>
                    <p className="text-xs text-slate-500">
                      Jenis Proyek / Klien
                    </p>

                    <p className="mt-1 font-semibold">
                      {project.client}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <UserRound
                    size={22}
                    className="text-indigo-400"
                  />

                  <div>
                    <p className="text-xs text-slate-500">
                      Peran
                    </p>

                    <p className="mt-1 font-semibold">
                      {project.role}
                    </p>
                  </div>
                </div>

              </div>

              <div className="mt-8 border-t border-white/10 pt-7">
                <p className="text-sm text-slate-400">
                  Tertarik membuat proyek serupa?
                </p>

                <Link
                  href={`/order?service=${project.serviceSlug}`}
                  className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-indigo-600 px-4 py-4 font-semibold hover:bg-indigo-500"
                >
                  Pesan Jasa
                  <ArrowUpRight size={18} />
                </Link>
              </div>

            </aside>

          </div>
        </section>

        {project.gallery.length > 0 && (
          <section className="px-6 pb-20">
            <div className="mx-auto max-w-7xl">

              <h2 className="mb-10 text-3xl font-bold">
                Galeri Proyek
              </h2>

              <div className="grid gap-6 md:grid-cols-2">
                {project.gallery.map((image, index) => (
                  <div
                    key={`${image}-${index}`}
                    className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-[#10141f]"
                  >
                    <Image
                      src={image}
                      alt={`${project.title} - Galeri ${index + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>

            </div>
          </section>
        )}

        {relatedProjects.length > 0 && (
          <section className="border-t border-white/5 px-6 py-20">
            <div className="mx-auto max-w-7xl">

              <h2 className="mb-10 text-3xl font-bold">
                Proyek Lainnya
              </h2>

              <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((item) => (
                  <ProjectCard
                    key={item.id}
                    project={item}
                  />
                ))}
              </div>

            </div>
          </section>
        )}

      </main>

      <Footer />
    </>
  );
}

export default function ProjectDetailPage(props:PageProps){return <Suspense fallback={<p>Memuat proyek...</p>}><Content {...props}/></Suspense>}
