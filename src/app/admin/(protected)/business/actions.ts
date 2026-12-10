"use server";
import {privileged} from '@/lib/supabase/privileged';
import {requireAdmin} from '@/lib/auth/admin';
import {modules} from '@/lib/business-fields';
import {normalizeProjectSlug} from '@/lib/project-slug';
import {revalidatePath} from 'next/cache';
export async function saveBusiness(table:string,id:string,form:FormData){
 const {supabase}=await requireAdmin();
 if(!Object.prototype.hasOwnProperty.call(modules,table)) return 'Modul tidak valid';
 const payload:Record<string,unknown>={};
 for(const field of modules[table].fields){
  if(table==='projects'&&id&&['description','overview','client','role','technologies','features','demo_url','github_url'].includes(field.key)&&!form.has(field.key))continue;
  const raw=table==='projects'&&field.key==='slug'?normalizeProjectSlug(String(form.get('slug')||form.get('title')||'')):String(form.get(field.key)??'').trim();
  if(raw.length>10000 || (field.required&&!raw)) return `${field.label} tidak valid`;
  if(field.type==='boolean') payload[field.key]=raw==='on';
  else if(field.type==='number'){const n=Number(raw);if(!Number.isSafeInteger(n)||n<0)return `${field.label} tidak valid`;payload[field.key]=n;}
  else if(field.type==='list') payload[field.key]=raw.split('\n').map(x=>x.trim()).filter(Boolean);
  else if(field.type==='select'&&field.options&&!field.options.includes(raw))return `${field.label} tidak valid`;
  else if(field.type==='url'&&raw&&!/^https:\/\//i.test(raw))return 'URL harus HTTPS';
  else payload[field.key]=raw||null;
 }
 if(table==='projects'){
  if(!id||'description' in payload)payload.description=payload.description??'';
  if(!id||'overview' in payload)payload.overview=payload.overview??'';
  if(!payload.thumbnail&&!(payload.gallery as string[]).length)return 'Tambahkan minimal satu gambar portofolio.';
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(payload.slug))||String(payload.slug).length>180)return 'Slug harus berisi huruf kecil, angka, dan tanda hubung, maksimal 180 karakter';
  let check=supabase.from('projects').select('id').eq('slug',payload.slug);
  if(id)check=check.neq('id',id);
  const existing=await check.limit(1);
  if(existing.error)return 'Gagal memeriksa slug. Coba lagi.';
  if(existing.data.length)return 'Slug sudah digunakan oleh portofolio lain. Pilih slug lain.';
  const file=form.get('thumbnail_file');const gallery=form.getAll('gallery_files');
  const files=[file,...gallery].filter((x):x is File=>x instanceof File&&x.size>0);
  for(const x of files)if(x.size>5*1024*1024||!['image/jpeg','image/png','image/webp'].includes(x.type))return 'Gambar harus JPG/PNG/WEBP maksimal 5 MB';
  const urls:string[]=[];
  for(const x of files){const path=crypto.randomUUID()+'.'+({'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[x.type]);const r=await supabase.storage.from('portfolio').upload(path,x,{contentType:x.type});if(r.error)return r.error.message;urls.push(supabase.storage.from('portfolio').getPublicUrl(path).data.publicUrl);}
  if(file instanceof File&&file.size>0)payload.thumbnail=urls.shift();
  payload.gallery=[...(payload.gallery as string[]),...urls];
 }
 if(table==='orders'){
  const s=await supabase.from('services').select('title').eq('id',payload.service_id).single();if(s.error)return 'Layanan tidak ditemukan';
  const p=payload.package_id?await supabase.from('service_packages').select('title').eq('id',payload.package_id).eq('service_id',payload.service_id).single():null;if(p?.error)return 'Paket tidak cocok dengan layanan';
  if(!id){payload.service_title=s.data.title;payload.package_title=p?.data?.title??null;}
  else {const old=await supabase.from('orders').select('service_id,package_id').eq('id',id).single();if(old.error||String(old.data.service_id)!==String(payload.service_id)||old.data.package_id!==payload.package_id)return 'Layanan/paket pesanan lama tidak boleh diubah';}
  if(payload.status==='completed'){payload.progress=100;payload.completed_at=new Date().toISOString();}
 }
 if(table==='site_settings'){payload.id=1; if(payload.whatsapp&&!/^62\d{8,15}$/.test(String(payload.whatsapp)))return 'WhatsApp harus format 628...';}
 const q=table==='site_settings'?supabase.from(table).upsert(payload):id?supabase.from(table).update(payload).eq('id',id):supabase.from(table).insert(payload);
 const r=await q.select('id').single();if(r.error)return table==='projects'&&r.error.code==='23505'?'Slug sudah digunakan. Pilih slug lain.':r.error.message;
 revalidatePath('/', 'layout');return '';
}
export async function removeBusiness(table:string,id:string){const {supabase}=await requireAdmin();if(['orders','customers'].includes(table)){const r=await supabase.rpc('abe_delete_operational',{p_table:table,p_id:id});if(r.error)return 'Penghapusan gagal: '+r.error.message;const db=privileged();const queue=await db.from('abe_cleanup_queue').select('bucket,path').limit(100);for(const item of queue.data??[]){const removed=await db.storage.from(item.bucket).remove([item.path]);if(!removed.error)await db.from('abe_cleanup_queue').delete().eq('bucket',item.bucket).eq('path',item.path);}revalidatePath('/','layout');return '';}if(!Object.prototype.hasOwnProperty.call(modules,table)||['payments','site_settings'].includes(table))return 'Data transaksi tidak boleh dihapus';const r=await supabase.from(table).delete().eq('id',id).select('id').single();if(r.error)return table==='customers'&&r.error.code==='23503'?'Pelanggan memiliki riwayat pesanan. Gunakan Arsipkan untuk mempertahankan transaksi.':r.error.message;revalidatePath('/','layout');return '';}

export async function archiveCustomer(id:string, archived:boolean){const {supabase}=await requireAdmin();const r=await supabase.from('customers').update({archived_at:archived?new Date().toISOString():null}).eq('id',id).select('id').single();if(r.error)return 'Gagal mengubah arsip pelanggan.';revalidatePath('/admin/customers');return ''; }
