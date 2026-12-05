
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Plus,
  Minus,
  ArrowUpRight,
} from "lucide-react";

import {
  faqs,
  faqCategories,
} from "@/data/faq";

interface FAQProps {
  fullPage?: boolean;
}

export default function FAQ({
  fullPage = false,
}: FAQProps) {
  const [category, setCategory] = useState("Semua");

  const [openId, setOpenId] = useState<number | null>(
    null
  );

  const filteredFaqs = fullPage
    ? faqs.filter(
        (item) =>
          category === "Semua" ||
          item.category === category
      )
    : faqs.slice(0, 5);

  return (
    <section
      id="faq"
      className="scroll-mt-20 px-6 py-24"
    >
      <div className="mx-auto max-w-4xl">

        <div className="mb-12 text-center">

          <p className="mb-4 text-sm font-semibold tracking-widest text-indigo-400">
            FREQUENTLY ASKED QUESTIONS
          </p>

          <h2 className="text-4xl font-extrabold md:text-5xl">
            Pertanyaan Umum
          </h2>

          <p className="mt-5 text-slate-400">
            Temukan jawaban mengenai layanan,
            pemesanan, dan pengerjaan proyek.
          </p>

        </div>

        {fullPage && (
          <div className="mb-10 flex flex-wrap justify-center gap-3">

            {faqCategories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => {
                  setCategory(item);
                  setOpenId(null);
                }}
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
        )}

        <div className="space-y-4">

          {filteredFaqs.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border bg-[#10141f] transition ${
                  isOpen
                    ? "border-indigo-500/50"
                    : "border-white/10"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  onClick={() =>
                    setOpenId(isOpen ? null : item.id)
                  }
                  className="flex w-full items-center justify-between gap-5 p-6 text-left font-semibold"
                >
                  {item.question}

                  {isOpen ? (
                    <Minus
                      size={20}
                      className="shrink-0 text-indigo-400"
                    />
                  ) : (
                    <Plus
                      size={20}
                      className="shrink-0 text-indigo-400"
                    />
                  )}
                </button>

                <div
                  id={`faq-answer-${item.id}`}
                  hidden={!isOpen}
                  className="px-6 pb-6 text-sm leading-relaxed text-slate-400"
                >
                  {item.answer}
                </div>

              </div>
            );
          })}

        </div>

        {!fullPage && (
          <div className="mt-10 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-3 rounded-xl border border-white/10 px-6 py-4 font-semibold hover:border-indigo-500"
            >
              Lihat Semua Pertanyaan
              <ArrowUpRight size={18} />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}
