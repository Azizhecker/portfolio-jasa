"use client";
import { Suspense, useActionState, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, LayoutDashboard, Sparkles } from "lucide-react";
import { accountAction, type AccountState } from "./actions";
import { createClient } from "@/lib/supabase/client";
import { customerDestination } from "@/lib/auth/customer-destination";

function AccountContent() {
  const params = useSearchParams();
  const next = params.get("next") ?? "";
  const [googleBusy, setGoogleBusy] = useState(false);
  const [googleError, setGoogleError] = useState(params.has("oauth_error") ? "Login Google gagal atau dibatalkan. Silakan coba lagi." : "");
  async function loginGoogle() {
    setGoogleBusy(true);
    setGoogleError("");
    try {
      const callback = new URL("/auth/callback", window.location.origin);
      callback.searchParams.set("next", customerDestination(next));
      const { data, error } = await createClient().auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: callback.toString(), queryParams: { prompt: "select_account" }, skipBrowserRedirect: true },
      });
      if (error || !data.url) throw new Error("OAuth failed");
      window.location.assign(data.url);
    } catch {
      setGoogleError("Tidak dapat membuka login Google. Silakan coba lagi.");
      setGoogleBusy(false);
    }
  }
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
                <button disabled={busy || googleBusy || result.kind === "login"} className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-4 font-semibold transition hover:bg-indigo-500 disabled:opacity-50">{busy ? "Memproses..." : register ? "Daftar akun" : "Masuk ke akun"}<ArrowRight size={18}/></button>
              </form>
              <div className="my-5 flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-white/10"/>atau lanjutkan dengan<span className="h-px flex-1 bg-white/10"/></div>
              {googleError && <p role="alert" className="mb-3 rounded-xl bg-red-500/10 p-3 text-sm text-red-300">{googleError}</p>}
              <button type="button" onClick={loginGoogle} disabled={busy || googleBusy || result.kind === "login"} className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-4 py-3.5 font-semibold text-slate-900 transition hover:bg-slate-200 disabled:opacity-50">
                <svg aria-hidden="true" viewBox="0 0 48 48" width="20" height="20"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.76 7.18l7.73 6C44.42 38.03 46.98 31.86 46.98 24.55z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.5 24c0-1.59.27-3.13.76-4.59l-7.97-6.19a24 24 0 0 0 0 21.56z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6C30.03 37.65 27.26 38.5 24 38.5c-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
                {googleBusy ? "Menghubungkan ke Google..." : "Lanjutkan dengan Google"}
              </button>
              <p className="mt-6 text-center text-sm text-slate-400">{register ? "Sudah punya akun?" : "Belum punya akun?"} <button type="button" disabled={busy || googleBusy || result.kind === "login"} onClick={() => {setMode(register ? "login" : "register");setPassword("");setShowMessage(false);}} className="font-semibold text-indigo-400 hover:underline">{register ? "Masuk" : "Daftar sekarang"}</button></p>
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
