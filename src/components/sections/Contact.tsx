import {Suspense} from "react";

import { MessageCircle, ArrowUpRight } from "lucide-react";
import {getSettings} from "@/lib/public-business";

async function Content() {
 const siteConfig=await getSettings();
 const whatsappLink=()=>siteConfig.whatsapp?`https://wa.me/${siteConfig.whatsapp}`:"/#contact";
  return (
    <section id="contact" className="px-6 py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-indigo-500/20 bg-linear-to-br from-indigo-950 to-[#10141f] px-8 py-20 text-center">

        <p className="mb-5 text-sm font-semibold tracking-widest text-indigo-300">
          LET&apos;S WORK TOGETHER
        </p>

        <h2 className="text-4xl font-bold md:text-6xl">
          Siap Memulai
          <span className="gradient-text block">
            Proyek Anda?
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-relaxed text-slate-400">
          Ceritakan kebutuhan Anda dan diskusikan
          solusi digital yang sesuai dengan anggaran
          serta tujuan proyek.
        </p>

        {siteConfig.whatsapp ? (
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-emerald-600 px-7 py-4 font-semibold transition hover:bg-emerald-500"
          >
            <MessageCircle size={21} />
            Konsultasi via WhatsApp
            <ArrowUpRight size={18} />
          </a>
        ) : (
          <p className="mt-8 text-sm text-slate-400">
            Kontak pemesanan sedang disiapkan.
          </p>
        )}

      </div>
    </section>
  );
}

export default function Contact(){return <Suspense fallback={null}><Content/></Suspense>}
