
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  UserRound,
  MapPin,
  GraduationCap,
  BriefcaseBusiness,
  Award,
  Code2,
  Palette,
  Layers,
  BrainCircuit,
  Video,
  Monitor,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import {
  profile,
  skillGroups,
  experiences,
  achievements,
} from "@/data/profile";

import {getProjects} from "@/lib/public-business";

import { getPublicCatalog } from "@/lib/public-catalog";
import { Suspense } from "react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: `Kenali profil, pengalaman, dan keahlian di balik ${siteConfig.name}.`,
};

const skillIcons = [
  Code2,
  Palette,
  Layers,
  BrainCircuit,
  Video,
  Monitor,
];

async function Content() {
 const projects=await getProjects();
  const {services,serviceDetails} = await getPublicCatalog();
  const packageCount = Object.values(
    serviceDetails
  ).reduce(
    (total, detail) =>
      total + detail.packages.length,
    0
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-20">

        {/* HERO */}
        <section className="grid-background px-6 py-24 md:py-32">
          <div className="mx-auto max-w-5xl text-center">

            <p className="mb-6 text-sm font-semibold tracking-widest text-indigo-400">
              ABOUT US
            </p>

            <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
              Creativity Meets
              <br />
              <span className="gradient-text">
                Technology.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-slate-400">
              Menggabungkan kreativitas, teknologi,
              dan inovasi untuk menciptakan solusi
              digital yang memberikan nilai nyata.
            </p>

          </div>
        </section>

        {/* FOUNDER */}
        <section className="px-6 pb-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

            <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-indigo-950 to-[#10141f]">

              {profile.photo ? (
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 448px"
                  className="object-cover"
                />
              ) : (
                <UserRound
                  size={130}
                  className="text-indigo-400"
                />
              )}

              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 to-transparent p-8">

                <h2 className="text-2xl font-bold">
                  {profile.name}
                </h2>

                <p className="mt-2 text-sm text-indigo-300">
                  {profile.position}
                </p>

              </div>
            </div>

            <div>

              <p className="mb-5 text-sm font-semibold tracking-widest text-indigo-400">
                MEET THE FOUNDER
              </p>

              <h2 className="text-4xl font-extrabold md:text-5xl">
                {profile.name}
              </h2>

              <p className="mt-4 text-xl font-medium text-indigo-400">
                {profile.headline}
              </p>

              <p className="mt-7 leading-relaxed text-slate-400">
                {profile.description}
              </p>

              <p className="mt-5 leading-relaxed text-slate-400">
                {profile.biography}
              </p>

              <div className="mt-8 space-y-5">

                <div className="flex items-center gap-4">
                  <MapPin className="text-indigo-400" />
                  <span>{profile.location}</span>
                </div>

                <div className="flex items-center gap-4">
                  <GraduationCap className="shrink-0 text-indigo-400" />

                  <div>
                    <p className="font-semibold">
                      {profile.education.degree}
                    </p>

                    <p className="text-sm text-slate-400">
                      {profile.education.university}
                    </p>
                  </div>
                </div>

              </div>

              <Link
                href="/portfolio"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-indigo-600 px-6 py-4 font-semibold hover:bg-indigo-500"
              >
                Lihat Portofolio
                <ArrowUpRight size={20} />
              </Link>

            </div>

          </div>
        </section>

        {/* STATISTICS */}
        <section className="border-y border-white/5 bg-[#10141f] px-6 py-16">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 text-center md:grid-cols-4">

            {[
              {
                value: projects.length,
                label: "Proyek Portofolio",
              },
              {
                value: services.length,
                label: "Layanan Digital",
              },
              {
                value: packageCount,
                label: "Paket Layanan",
              },
              {
                value: skillGroups.length,
                label: "Bidang Keahlian",
              },
            ].map((item) => (
              <div key={item.label}>
                <p className="gradient-text text-4xl font-extrabold md:text-5xl">
                  {item.value}
                </p>

                <p className="mt-3 text-sm text-slate-400">
                  {item.label}
                </p>
              </div>
            ))}

          </div>
        </section>

        {/* SKILLS */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-7xl">

            <div className="mb-14 text-center">
              <p className="mb-4 text-sm font-semibold tracking-widest text-indigo-400">
                OUR EXPERTISE
              </p>

              <h2 className="text-4xl font-extrabold md:text-5xl">
                Keahlian & Teknologi
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {skillGroups.map((group, index) => {
                const Icon = skillIcons[index] ?? Code2;

                return (
                  <div
                    key={group.title}
                    className="rounded-3xl border border-white/10 bg-[#10141f] p-7 transition hover:border-indigo-500/50"
                  >
                    <div className="mb-6 inline-flex rounded-xl bg-indigo-500/10 p-4 text-indigo-400">
                      <Icon size={28} />
                    </div>

                    <h3 className="text-xl font-bold">
                      {group.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {group.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}

            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="border-y border-white/5 bg-[#0b0e17] px-6 py-24">
          <div className="mx-auto max-w-7xl">

            <h2 className="mb-12 flex items-center gap-4 text-3xl font-extrabold md:text-4xl">
              <BriefcaseBusiness className="text-indigo-400" />
              Pengalaman Profesional
            </h2>

            <div className="space-y-5">

              {experiences.map((item) => (
                <div
                  key={`${item.organization}-${item.position}`}
                  className="grid gap-5 rounded-2xl border border-white/10 bg-[#10141f] p-7 md:grid-cols-[180px_1fr]"
                >
                  <p className="font-semibold text-indigo-400">
                    {item.year}
                  </p>

                  <div>
                    <h3 className="text-xl font-bold">
                      {item.position}
                    </h3>

                    <p className="mt-2 text-indigo-300">
                      {item.organization}
                    </p>

                    <p className="mt-4 leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}

            </div>

          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-7xl">

            <h2 className="mb-12 text-center text-4xl font-extrabold">
              Prestasi & Pengalaman Kompetisi
            </h2>

            <div className="grid gap-6 md:grid-cols-3">

              {achievements.map((item) => (
                <div
                  key={`${item.title}-${item.year}`}
                  className="rounded-3xl border border-white/10 bg-[#10141f] p-8"
                >
                  <Award
                    size={42}
                    className="mb-6 text-amber-400"
                  />

                  <p className="mb-3 text-sm text-indigo-400">
                    {item.year}
                  </p>

                  <h3 className="text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-slate-400">
                    {item.organization}
                  </p>
                </div>
              ))}

            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-5xl rounded-3xl border border-indigo-500/20 bg-linear-to-br from-indigo-950 to-[#10141f] p-12 text-center">

            <h2 className="text-3xl font-extrabold md:text-4xl">
              Mari Berkolaborasi.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-slate-400">
              Wujudkan kebutuhan desain dan teknologi
              Anda bersama {siteConfig.name}.
            </p>

            <Link
              href="/order"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 font-semibold hover:bg-indigo-500"
            >
              Mulai Proyek
              <ArrowUpRight size={20} />
            </Link>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default function AboutPage() { return <Suspense fallback={<p className="p-24 text-center">Memuat data...</p>}><Content/></Suspense>; }
