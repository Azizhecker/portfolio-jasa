'use server';
import {createClient} from '@/lib/supabase/server';
import {privileged} from '@/lib/supabase/privileged';
import {requireAdmin} from '@/lib/auth/admin';
import {revalidatePath} from 'next/cache';
import {redirect} from 'next/navigation';
export async function uploadProject(form:FormData){
 await requireAdmin(); const db=privileged(); const id=String(form.get('order')); const kind=String(form.get('kind')); const file=form.get('file');
 if(!['preview','final'].includes(kind)||!(file instanceof File)||!file.size||file.size>20971520||! /\.(pdf|zip|png|jpe?g|webp|docx|xlsx|pptx|mp4|txt)$/i.test(file.name)) throw new Error('File tidak valid (maks. 20 MB)');
 const {data:o}=await db.from('orders').select('id,service_id').eq('id',id).maybeSingle();if(!o)throw new Error('Pesanan tidak tersedia'); const {data:service}=await db.from('services').select('delivery_method').eq('id',o.service_id).single();if(service?.delivery_method!=='download')throw new Error('Gunakan WhatsApp untuk layanan ini');
 const path=id+'/'+crypto.randomUUID();const u=await db.storage.from('project-deliverables').upload(path,file,{contentType:'application/octet-stream'});if(u.error)throw new Error('Upload gagal');
 const r=await db.from('project_files').insert({order_id:id,filename:file.name.slice(0,200),path,kind});if(r.error){await db.storage.from('project-deliverables').remove([path]);throw new Error('Pencatatan gagal');}revalidatePath('/admin/delivery');revalidatePath('/dashboard');
}
export async function requestRevision(form:FormData){const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)redirect('/account');const id=String(form.get('order'));const message=String(form.get('message')??'').trim();const {data:o}=await db.from('orders').select('id,status,customers!inner(auth_user_id)').eq('id',id).eq('customers.auth_user_id',user.id).maybeSingle();if(!o||o.status==='cancelled'||message.length<5||message.length>2000)throw new Error('Revisi tidak valid');const r=await privileged().from('revision_requests').insert({order_id:id,message});if(r.error)throw new Error('Revisi gagal');revalidatePath('/dashboard');revalidatePath('/admin/delivery');}
export async function replyRevision(form:FormData){await requireAdmin();const reply=String(form.get('reply')??'').trim();if(!reply||reply.length>2000)throw new Error('Tanggapan tidak valid');const r=await privileged().from('revision_requests').update({reply,status:'resolved'}).eq('id',String(form.get('id')));if(r.error)throw new Error('Tanggapan gagal');revalidatePath('/admin/delivery');revalidatePath('/dashboard');}

export async function completeProject(form:FormData){
 const {supabase}=await requireAdmin();
 const id=String(form.get('order')??'');
 const r=await supabase.rpc('abe_complete_project',{p_order:id});
 if(r.error)redirect('/admin/delivery?order='+encodeURIComponent(id)+'&error=complete');
 revalidatePath('/admin/delivery');revalidatePath('/admin/orders');revalidatePath('/dashboard');redirect('/admin/delivery?order='+encodeURIComponent(id)+'&success=1');
}
