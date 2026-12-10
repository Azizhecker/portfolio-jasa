'use server';
import {createClient} from '@/lib/supabase/server';
import {redirect} from 'next/navigation';
export type AccountState = {kind:'idle'|'error'|'registered'|'login'; message:string; email?:string; destination?:string};
export async function accountAction(_:AccountState,form:FormData):Promise<AccountState>{
 const db=await createClient();
 const email=String(form.get('email')??'').trim();
 const password=String(form.get('password')??'');
 const fail=(message:string):AccountState=>({kind:'error',message,email});
 if(!email||password.length<8)return fail('Masukkan email dan kata sandi minimal 8 karakter.');
 if(form.get('mode')==='register'){
  const r=await db.auth.signUp({email,password});
  if(r.error)return fail('Pendaftaran gagal. Periksa email dan kata sandi atau gunakan email lain.');
  if(!r.data.session)return fail('Akun belum dapat diaktifkan langsung. Hubungi administrator atau gunakan akun yang sudah terdaftar.');
  const out=await db.auth.signOut({scope:'local'});
  if(out.error)return fail('Akun dibuat, tetapi sesi belum dapat ditutup. Silakan muat ulang halaman.');
  return {kind:'registered',message:'Pendaftaran berhasil! Silakan login menggunakan email dan kata sandi Anda.',email};
 }
 const r=await db.auth.signInWithPassword({email,password});
 if(r.error||!r.data.session)return fail('Email atau kata sandi salah, atau akun belum aktif.');
 const next=String(form.get('next')??'');
 const p=new URLSearchParams(next.startsWith('/order?')?next.slice(7):'');
 const safe=new URLSearchParams();
 for(const k of ['service','package']){const v=p.get(k);if(v)safe.set(k,v);}
 return {kind:'login',message:'Login berhasil. Mengalihkan...',destination:next==='/order'||next.startsWith('/order?')?'/order'+(safe.size?'?'+safe.toString():''):'/dashboard'};
}
export async function signOut(){const db=await createClient();await db.auth.signOut();redirect('/account');}
