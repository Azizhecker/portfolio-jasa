import {Suspense} from 'react';
import {requireAdmin} from '@/lib/auth/admin';
import Link from 'next/link';
import {Bell,Wallet,ShoppingBag,MessageSquare,ArrowUpRight} from 'lucide-react';
import NotificationAction from './NotificationAction';
type Params=Promise<{view?:string;error?:string}>;
async function Content({searchParams}:{searchParams:Params}){
 const {supabase}=await requireAdmin();const q=await searchParams;const view=q.view==='unread'?'unread':q.view==='read'?'read':'all';
 const [n,c]=await Promise.all([supabase.rpc('abe_visible_notifications',{p_view:view}),supabase.rpc('abe_unread_notifications')]);
 if(n.error||c.error)return <p className="text-red-400">Gagal memuat notifikasi. Pastikan migrasi 0262 sudah dijalankan.</p>;
 const rows=(n.data??[]) as {id:string;kind:string;message:string;created_at:string;is_read:boolean}[];
 return <div className="space-y-5"><div className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-3xl font-bold">Notifikasi</h1><p className="mt-2 text-slate-400">100 aktivitas terbaru sesuai filter. Khusus akun Anda.</p></div><div className="flex flex-wrap gap-2"><NotificationAction mode="read_all" label="Tandai semua dibaca"/><NotificationAction mode="hide_all" label="Hapus semua"/></div></div>
 {q.error&&<p role="alert" className="rounded-lg border border-red-500/30 p-3 text-red-400">Gagal memproses notifikasi. Silakan coba lagi.</p>}
 <nav className="flex flex-wrap gap-2">{[['all','Semua'],['unread',`Belum dibaca (${c.data??0})`],['read','Sudah dibaca']].map(([key,label])=><Link key={key} href={'/admin/notifications?view='+key} className={`rounded-lg px-4 py-2 text-sm ${view===key?'bg-indigo-500/20 text-indigo-300':'border border-white/10 text-slate-400'}`}>{label}</Link>)}</nav>
 {rows.map(x=>{const Icon=x.kind==='payments'?Wallet:x.kind==='orders'?ShoppingBag:MessageSquare;return <article key={x.id} className={`rounded-xl border bg-[#10141f] p-4 sm:p-5 ${x.is_read?'border-white/10':'border-indigo-500/40'}`}><div className="flex items-start gap-3"><div className="rounded-xl bg-indigo-500/15 p-3 text-indigo-300"><Icon size={22}/></div><div className="min-w-0 flex-1"><p className="break-words font-semibold">{x.message}</p><p className="mt-1 text-sm text-slate-400">{new Date(x.created_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})} WIB</p></div>{!x.is_read&&<span className="rounded-full bg-indigo-500/20 px-2 py-1 text-xs text-indigo-300">Baru</span>}</div><div className="mt-4 flex flex-wrap items-center gap-2"><Link className="inline-flex items-center gap-2 rounded-lg bg-indigo-500/15 px-3 py-2 text-sm text-indigo-300" href={x.kind==='orders'?'/admin/orders':x.kind==='payments'?'/admin/payments':'/admin/delivery'}>Buka modul <ArrowUpRight size={15}/></Link>{!x.is_read?<NotificationAction mode="read" id={x.id} label="Tandai dibaca"/>:<span className="px-2 text-sm text-slate-400">Dibaca</span>}<NotificationAction mode="hide" id={x.id} label="Hapus"/></div></article>})}
 {!rows.length&&<div className="rounded-xl border border-white/10 p-10 text-center text-slate-400"><Bell className="mx-auto mb-3"/>Tidak ada notifikasi pada filter ini.</div>}</div>
}
export default function Page({searchParams}:{searchParams:Params}){return <Suspense fallback={<p>Memuat notifikasi...</p>}><Content searchParams={searchParams}/></Suspense>}
