import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getProjects } from "@/lib/public-business";
type PageProps={params:Promise<{slug:string}>};
export async function generateMetadata({params}:PageProps):Promise<Metadata>{const {slug}=await params;const p=(await getProjects()).find(x=>x.slug===slug);return {title:p?.title??"Proyek Tidak Ditemukan",description:p?.description};}
async function Content({params}:PageProps){const {slug}=await params;const p=(await getProjects()).find(x=>x.slug===slug);if(!p)notFound();const images=[...new Set([p.thumbnail,...p.gallery].filter(Boolean))];return <><Navbar/><main className="min-h-screen px-4 pb-20 pt-28 md:px-8"><div className="mx-auto max-w-6xl"><Link href="/portfolio" className="inline-flex items-center gap-2 text-sm text-slate-400"><ArrowLeft size={18}/> Kembali ke Portofolio</Link><header className="py-8"><p className="text-sm text-indigo-400">{p.category} · {p.year}</p><h1 className="mt-2 text-3xl font-bold md:text-5xl">{p.title}</h1></header><div className="overflow-hidden rounded-xl bg-[#10141f]">{images.map((src,i)=><img key={src} src={src} alt={`${p.title} — ${i+1}`} loading={i===0?"eager":"lazy"} className="block h-auto w-full"/>)}{!images.length&&<p className="p-12 text-center text-slate-400">Dokumentasi visual belum tersedia.</p>}</div><div className="mt-8 flex flex-wrap items-center gap-4">{p.demoUrl&&<a href={p.demoUrl} target="_blank" rel="noreferrer">Live Demo ↗</a>}{p.githubUrl&&<a href={p.githubUrl} target="_blank" rel="noreferrer">Source Code ↗</a>}<Link href={p.serviceSlug?`/order?service=${p.serviceSlug}`:"/order"} className="ml-auto inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3">Pesan Jasa <ArrowUpRight size={18}/></Link></div></div></main><Footer/></>}
export default function Page(props:PageProps){return <Suspense fallback={<p>Memuat proyek...</p>}><Content {...props}/></Suspense>}
