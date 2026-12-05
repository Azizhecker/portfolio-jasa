
import Link from "next/link";

import {
  ArrowUpRight,
  Code2,
  Palette,
  BrainCircuit,
  Target,
} from "lucide-react";

import { siteConfig } from "@/data/site";

const values = [
  {
    icon: Palette,
    title: "Creative Design",
    description:
      "Desain visual yang kreatif, profesional, dan sesuai identitas bisnis.",
  },
  {
    icon: Code2,
    title: "Modern Technology",
    description:
      "Pengembangan solusi digital menggunakan teknologi yang sesuai kebutuhan.",
  },
  {
    icon: BrainCircuit,
    title: "Data Driven",
    description:
      "Pendekatan analitis untuk membantu pengambilan keputusan.",
  },
  {
    icon: Target,
    title: "Client Focused",
    description:
      "Mengutamakan komunikasi dan kebutuhan setiap pelanggan.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 px-6 py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

        <div>

          <p className="mb-5 text-sm font-semibold tracking-widest text-indigo-400">
            WHO WE ARE
          </p>

          <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
            Lebih dari Sekadar
            <br />
            <span className="gradient-text">
              Layanan Digital.
            </span>
          </h2>

          <p className="mt-7 leading-relaxed text-slate-400">
            {siteConfig.name} merupakan Creative &
            Technology Studio yang menggabungkan
            kreativitas, desain, dan teknologi untuk
            membantu kebutuhan digital Anda.
          </p>

          <p className="mt-5 leading-relaxed text-slate-400">
            Kami menyediakan berbagai layanan mulai
            dari desain grafis, pengembangan website,
            multimedia, hingga pengolahan data dan
            machine learning.
          </p>

          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-indigo-600 px-6 py-4 font-semibold hover:bg-indigo-500"
          >
            Kenali Kami Lebih Dekat
            <ArrowUpRight size={20} />
          </Link>

        </div>

        <div className="grid gap-5 sm:grid-cols-2">

          {values.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-[#10141f] p-6 transition hover:border-indigo-500/50"
            >
              <item.icon
                size={30}
                className="mb-5 text-indigo-400"
              />

              <h3 className="text-lg font-bold">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
