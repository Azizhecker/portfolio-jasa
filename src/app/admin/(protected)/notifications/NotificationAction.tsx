"use client";
import {useFormStatus} from 'react-dom';
import {Trash2,CheckCheck} from 'lucide-react';
import {changeNotifications} from './actions';
function Submit({mode,label}:{mode:string;label:string}){const {pending}=useFormStatus();const remove=mode.startsWith('hide');return <button disabled={pending} className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium disabled:opacity-50 ${remove?'border-red-500/25 text-red-400 hover:bg-red-500/10':'border-white/10 text-emerald-400 hover:bg-white/5'}`}>{remove?<Trash2 size={16}/>:<CheckCheck size={16}/>} {pending?'Memproses...':label}</button>}
export default function NotificationAction({mode,id,label}:{mode:string;id?:string;label:string}){return <form action={changeNotifications} onSubmit={e=>{if(mode.startsWith('hide')&&!window.confirm(mode==='hide_all'?'Hapus semua notifikasi dari akun Anda?':'Hapus notifikasi ini dari akun Anda?'))e.preventDefault()}}><input type="hidden" name="mode" value={mode}/>{id&&<input type="hidden" name="id" value={id}/>}<Submit mode={mode} label={label}/></form>}
