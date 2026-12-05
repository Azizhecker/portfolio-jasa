"use client";
export default function ErrorPage({reset}: {error: Error; reset:()=>void}) {
  return <main className="mx-auto max-w-xl px-6 py-32 text-center"><h1 className="text-2xl font-bold">Data sementara tidak tersedia</h1><p className="my-5 text-slate-400">Silakan coba kembali. Harga lama tidak ditampilkan agar tidak menyesatkan.</p><button className="rounded-xl bg-indigo-600 px-5 py-3" onClick={reset}>Coba lagi</button></main>;
}
