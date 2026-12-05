
import Link from "next/link";
import { Suspense } from "react";
import { getPublicCatalog } from "@/lib/public-catalog";

import {
  Mail,
  MapPin,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

import Logo from "@/components/ui/Logo";

import {getSettings} from "@/lib/public-business";

const navigation = [
  { name: "Beranda", href: "/" },
  { name: "Layanan", href: "/services" },
  { name: "Daftar Harga", href: "/pricing" },
  { name: "Portofolio", href: "/portfolio" },
  { name: "Tentang Kami", href: "/about" },
  { name: "FAQ", href: "/faq" },
  { name: "Kontak", href: "/#contact" },
  { name: "Syarat & Ketentuan", href: "/terms" },
  { name: "Kebijakan Privasi", href: "/privacy" },
];

async function Content() {
 const siteConfig=await getSettings();
 const whatsappLink=()=>siteConfig.whatsapp?`https://wa.me/${siteConfig.whatsapp}`:"/#contact";
  return (
    <footer className="border-t border-white/10 bg-[#080b12] px-6 pb-8 pt-16">

      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <Logo showTagline />

            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Solusi kreatif dan teknologi untuk membantu
              bisnis Anda tumbuh dan berkembang di era digital.
            </p>

            <p className="mt-5 text-sm font-medium text-indigo-400">
              {siteConfig.tagline}
            </p>
          </div>

          <div>
            <h3 className="mb-5 font-semibold text-white">
              Navigasi
            </h3>

            <div className="space-y-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-sm text-slate-400 transition hover:text-indigo-400"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-semibold text-white">
              Layanan Kami
            </h3>

            <div className="space-y-3">
              <Suspense fallback={<li>Memuat layanan...</li>}><FooterServices/></Suspense>
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-semibold text-white">
              Hubungi Kami
            </h3>

            <div className="space-y-4 text-sm text-slate-400">

              <div className="flex items-center gap-3">
                <MapPin
                  size={18}
                  className="shrink-0 text-indigo-400"
                />
                {siteConfig.location}
              </div>

              {siteConfig.email && (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 break-all hover:text-white"
                >
                  <Mail
                    size={18}
                    className="shrink-0 text-indigo-400"
                  />
                  {siteConfig.email}
                </a>
              )}

              <a
                href={whatsappLink()}
                className="flex items-center gap-3 hover:text-white"
              >
                <MessageCircle
                  size={18}
                  className="text-emerald-400"
                />
                WhatsApp Business
              </a>

            </div>

            <Link
              href="/order"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-3 text-sm font-medium text-indigo-400 transition hover:bg-indigo-500/20"
            >
              Mulai Proyek
              <ArrowUpRight size={16} />
            </Link>

          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 md:flex-row">

          <p>
            © 2026 {siteConfig.name}. All rights reserved.
          </p>

          <p>
            Creative Ideas. Digital Solutions.
          </p>

        </div>

      </div>
    </footer>
  );
}

async function FooterServices() { const {services} = await getPublicCatalog(); const links = services.map(s=>({name:s.title,href:`/services/${s.slug}`})); return <> {links.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-sm text-slate-400 transition hover:text-indigo-400"
                >
                  {item.name}
                </Link>
              ))} </>; }

export default function Footer(){return <Suspense fallback={null}><Content/></Suspense>}
