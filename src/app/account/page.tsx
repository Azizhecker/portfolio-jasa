"use client";
import { Suspense, useActionState, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, LayoutDashboard, Sparkles } from "lucide-react";
import { accountAction, type AccountState } from "./actions";

function AccountContent() {
  const next = useSearchParams().get("next") ?? "";
  const [mode, setMode] = useState<"login" | "register">("login");
  const [visible, setVisible] = useState(false);
  const [result, action, busy] = useActionState(accountAction, {kind:"idle",message:""} as AccountState);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showMessage, setShowMessage] = useState(true);
  useEffect(() => {
    setShowMessage(true);
    if(result.kind === "registered") { setMode("login"); setPassword(""); setVisible(false); }
    if(result.kind === "login" && result.destination) window.location.replace(result.destination);
  }, [result]);
  const message = showMessage ? result.message : "";
  const register = mode === "register";
  const field = "w-full rounded-xl border border-white/10 bg-[#080b12] py-3.5 pl-11 pr-12 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 autofill:shadow-[inset_0_0_0_1000px_#080b12] autofill:[-webkit-text-fill-color:white]";
  return (
    <main className="min-h-screen bg-[#080b12] px-5 py-8 text-white sm:px-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={17}/> Kembali ke beranda</Link>
        <div className="mt-8 grid overflow-hidden rounded-3xl border border-white/10 bg-[#10141f] lg:min-h-[640px] lg:grid-cols-2">
          <section className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-950 via-[#151b36] to-[#10141f] p-8 sm:p-12">
            <div className="relative z-10">
              <Link href="/" className="inline-flex items-center gap-3 text-xl font-bold"><span className="rounded-xl bg-indigo-600 p-2"><Sparkles size={23}/></span> AzizBrandEskom</Link>
              <p className="mt-12 text-xs font-semibold tracking-widest text-indigo-300">CUSTOMER PORTAL</p>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">Ide kreatif.<br/><span className="text-indigo-300">Solusi digital.</span></h1>
              <p className="mt-5 max-w-sm leading-relaxed text-slate-300">Kelola kebutuhan proyek digital Anda dalam satu akun.</p>
              <div className="mt-8 space-y-4 text-sm text-slate-300">
                <p className="flex items-center gap-3"><LayoutDashboard size={20} className="text-indigo-300"/> Pantau pesanan dan progres proyek</p>
                <p className="flex items-center gap-3"><ShieldCheck size={20} className="text-indigo-300"/> Kirim bukti dan pantau pembayaran</p>
              </div>
            </div>
            <p className="mt-12 text-xs text-slate-400">Creative Ideas. Digital Solutions.</p>
          </section>
          <section className="flex flex-col justify-center p-6 sm:p-12">
            <div className="mx-auto w-full max-w-md">
              <h2 className="text-3xl font-bold">{register ? "Buat akun baru" : "Selamat datang kembali"}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{register ? "Daftar untuk mulai memesan layanan kami." : "Masuk untuk melanjutkan ke akun pelanggan Anda."}</p>
              {next.startsWith("/order") && <p className="mt-5 rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-3 text-sm text-indigo-200">Masuk atau daftar untuk melanjutkan pesanan. Pilihan paket Anda tetap tersimpan pada tautan ini.</p>}
              <form action={action} className="mt-7 space-y-5">
                <input type="hidden" name="next" value={next}/>
                <input type="hidden" name="mode" value={mode}/>
                <div><label htmlFor="email" className="mb-2 block text-sm font-medium">Alamat email</label><div className="relative"><Mail size={19} className="absolute left-4 top-4 text-slate-500"/><input id="email" name="email" value={email} onChange={e=>setEmail(e.target.value)} type="email" autoComplete="email" placeholder="nama@email.com" required className={field}/></div></div>
                <div><label htmlFor="password" className="mb-2 block text-sm font-medium">Kata sandi</label><div className="relative"><LockKeyhole size={19} className="absolute left-4 top-4 text-slate-500"/><input id="password" name="password" value={password} onChange={e=>setPassword(e.target.value)} type={visible ? "text" : "password"} autoComplete={register ? "new-password" : "current-password"} minLength={8} placeholder="Minimal 8 karakter" required className={field}/><button type="button" aria-label={visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"} onClick={() => setVisible(v => !v)} className="absolute right-4 top-4 text-slate-400">{visible ? <EyeOff size={19}/> : <Eye size={19}/>}</button></div></div>
                {message && <p role="status" className={result.kind === "registered" || result.kind === "login" ? "rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-300" : "rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300"}>{message}</p>}
                <button disabled={busy || result.kind === "login"} className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-4 font-semibold transition hover:bg-indigo-500 disabled:opacity-50">{busy ? "Memproses..." : register ? "Daftar akun" : "Masuk ke akun"}<ArrowRight size={18}/></button>
              </form>
              <p className="mt-6 text-center text-sm text-slate-400">{register ? "Sudah punya akun?" : "Belum punya akun?"} <button type="button" disabled={busy || result.kind === "login"} onClick={() => {setMode(register ? "login" : "register");setPassword("");setShowMessage(false);}} className="font-semibold text-indigo-400 hover:underline">{register ? "Masuk" : "Daftar sekarang"}</button></p>
              <p className="mt-8 text-center text-xs text-slate-500"><Link href="/terms" className="hover:underline">Syarat & Ketentuan</Link> · <Link href="/privacy" className="hover:underline">Kebijakan Privasi</Link></p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
export default function Account() {
  return <Suspense fallback={<main className="min-h-screen bg-[#080b12] p-12 text-slate-400">Memuat akun...</main>}><AccountContent/></Suspense>;
}
