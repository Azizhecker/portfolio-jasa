import {createClient} from '@/lib/supabase/server';
import {privileged} from '@/lib/supabase/privileged';
export async function GET(_:Request,{params}:{params:Promise<{id:string}>}){
 const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)return new Response('Forbidden',{status:403});const {id}=await params;
 const {data:f}=await db.from('project_files').select('id,order_id,path,kind,filename').eq('id',id).maybeSingle();if(!f)return new Response('Not found',{status:404});
 const {data:profile}=await db.from('profiles').select('role').eq('id',user.id).maybeSingle();
 if(profile?.role!=='admin'){
 const {data:o}=await db.from('orders').select('status,total_price,service_id,customers!inner(auth_user_id),payments(amount,status,payment_type)').eq('id',f.order_id).eq('customers.auth_user_id',user.id).maybeSingle();if(!o||o.status==='cancelled')return new Response('Forbidden',{status:403});
 const {data:service}=await privileged().from('services').select('delivery_method').eq('id',o.service_id).single();if(service?.delivery_method!=='download')return new Response('Hubungi admin via WhatsApp',{status:403});
 const paid=o.payments.filter(p=>p.status==='verified').reduce((n,p)=>n+Number(p.amount)*(p.payment_type==='refund'?-1:1),0);
 if(f.kind==='final'&&(o.status!=='completed'||paid<Number(o.total_price)))return new Response('File terkunci',{status:403});}
 const r=await privileged().storage.from('project-deliverables').createSignedUrl(f.path,30,{download:f.filename});if(r.error)return new Response('Not found',{status:404});return new Response(null,{status:302,headers:{Location:r.data.signedUrl,'Cache-Control':'private, no-store'}});
}
