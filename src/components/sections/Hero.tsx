
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="grid-background relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-20 pt-36"
    >
      <div className="pointer-events-none absolute left-1/2 top-20 h-125 w-125 -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[150px]" />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.7 }}
        className="relative z-10 mx-auto max-w-5xl text-center"
      >
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-5 py-2 text-xs font-semibold tracking-widest text-indigo-300">
          <Sparkles size={15} />
          CREATIVE & TECHNOLOGY STUDIO
        </div>

        <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl lg:text-8xl">
          Solusi Digital untuk
          <span className="gradient-text block">
            Bisnis Masa Depan.
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
          Kami membantu bisnis Anda berkembang melalui
          desain kreatif, website profesional, pengolahan
          data, dan solusi teknologi yang tepat.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="#services"
            className="flex items-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 font-semibold transition hover:bg-indigo-500"
          >
            Jelajahi Layanan
            <ArrowUpRight size={19} />
          </Link>

          <Link
            href="/portfolio"
            className="flex items-center gap-3 rounded-xl border border-white/15 px-7 py-4 font-semibold transition hover:bg-white/5"
          >
            Lihat Portofolio
            <ArrowRight size={19} />
          </Link>
        </div>

        <div className="mx-auto mt-20 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/10 pt-10">
          {[
            ["10+", "Layanan Digital"],
            ["Custom", "Sesuai Kebutuhan"],
            ["Online", "Konsultasi"],
          ].map(([value, label]) => (
            <div key={label}>
              <h2 className="text-xl font-bold md:text-3xl">
                {value}
              </h2>
              <p className="mt-2 text-xs text-slate-500 md:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
