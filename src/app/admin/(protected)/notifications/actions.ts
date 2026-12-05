"use server";
import {requireAdmin} from '@/lib/auth/admin';
import {revalidatePath} from 'next/cache';
import {redirect} from 'next/navigation';
export async function changeNotifications(form:FormData){
 const {supabase}=await requireAdmin();
 const mode=String(form.get('mode')??'');
 const id=String(form.get('id')??'');
 const r=await supabase.rpc('abe_notification_action',{p_mode:mode,p_id:id||null});
 revalidatePath('/admin','layout');
 redirect('/admin/notifications'+(r.error?'?error=1':''));
}
