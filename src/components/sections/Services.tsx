
"use client";

import { useState } from "react";
import { Search } from "lucide-react";

import type { Service } from "@/types/service";
import ServiceCard from "@/components/ui/ServiceCard";

export default function Services({services}: {services: Service[]}) {
const categories = [
  "Semua",
  ...Array.from(
    new Set(services.map((service) => service.category))
  ),
];


  const [category, setCategory] = useState("Semua");
  const [search, setSearch] = useState("");

  const filtered = services.filter((service) => {
    const matchesCategory =
      category === "Semua" ||
      service.category === category;

    const matchesSearch =
      `${service.title} ${service.description} ${service.category}`
        .toLowerCase()
        .includes(search.toLowerCase().trim());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold tracking-widest text-indigo-400">
            OUR SERVICES
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Solusi untuk
            <span className="gradient-text">
              {" "}Kebutuhan Anda.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Pilih layanan profesional sesuai kebutuhan
            dan anggaran bisnis Anda.
          </p>
        </div>

        <div className="relative mx-auto mb-8 max-w-xl">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="search"
            aria-label="Cari layanan"
            placeholder="Cari layanan yang Anda butuhkan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#10141f] py-4 pl-12 pr-4 text-sm outline-none transition focus:border-indigo-500"
          />
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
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

        <p className="mb-6 text-sm text-slate-500">
          Menampilkan {filtered.length} layanan
        </p>

        {filtered.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 py-16 text-center text-slate-400">
            Layanan tidak ditemukan.
          </div>
        )}

      </div>
    </section>
  );
}
