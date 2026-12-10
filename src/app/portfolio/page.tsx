
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PortfolioGrid from "@/components/sections/PortfolioGrid";

import {getProjects} from "@/lib/public-business";
import {Suspense} from "react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Portofolio",
  description:
    `Jelajahi proyek desain, website, UI/UX, dan machine learning dari ${siteConfig.name}.`,
};

async function Content() {
 const projects=await getProjects();
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-20">

        <section className="px-6 py-12 text-center"><h1 className="text-4xl font-extrabold md:text-6xl"><span className="gradient-text">Portofolio.</span></h1></section>
        <PortfolioGrid projects={projects}/>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-5xl rounded-3xl border border-indigo-500/20 bg-linear-to-br from-indigo-950/50 to-purple-950/20 p-10 text-center md:p-16">

            <h2 className="text-3xl font-bold md:text-4xl">
              Mari Wujudkan Proyek Anda.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-slate-400">
              Punya ide atau kebutuhan digital?
              Diskusikan bersama kami untuk menemukan
              solusi yang tepat.
            </p>

            <Link
              href="/order"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 font-semibold transition hover:bg-indigo-500"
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

export default function PortfolioPage(){return <Suspense fallback={<p>Memuat portofolio...</p>}><Content/></Suspense>}
