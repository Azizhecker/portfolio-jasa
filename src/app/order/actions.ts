"use server";
import { getPublicCatalog } from "@/lib/public-catalog";
export async function verifyPackage(slug: string, id: string, price: number) {
  if(typeof slug !== "string" || typeof id !== "string" || !Number.isSafeInteger(price)) return false;
  const {services,serviceDetails} = await getPublicCatalog();
  return services.some(s=>s.slug===slug) && Boolean(serviceDetails[slug]?.packages.some(p=>p.id===id && p.price===price));
}

export async function submitOrder(input:unknown){
 const {createClient: sessionClient}=await import("@/lib/supabase/server");
 const session=await sessionClient();const {data:{user}}=await session.auth.getUser();if(!user)return {ok:false,message:"Silakan masuk ke akun pelanggan terlebih dahulu."};
 const {z}=await import('zod');
 const parsed=z.object({requestId:z.string().uuid(),slug:z.string().max(150),id:z.string().max(150),price:z.number().int().nonnegative().safe(),name:z.string().trim().min(2).max(150),phone:z.string().regex(/^[+0-9 ()-]{8,25}$/),email:z.union([z.string().email().max(254),z.literal('')]),description:z.string().trim().min(5).max(5000),deadline:z.union([z.string().regex(/^\d{4}-\d{2}-\d{2}$/),z.literal('')]),agreement:z.literal(true)}).safeParse(input);
 if(!parsed.success)return {ok:false,message:parsed.error.issues.map(i=>`${i.path.join('.')}: ${i.message}`).join('; ')};
 const key=process.env.SUPABASE_SECRET_KEY;const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
 if(!key||!url)return {ok:false,message:'Konfigurasi pemesanan belum tersedia.'};
 const {createClient}=await import('@supabase/supabase-js');const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});const v=parsed.data;
 const r=await db.rpc('abe_customer_order',{p_user:user.id,p_request:v.requestId,p_slug:v.slug,p_package:v.id,p_price:v.price,p_name:v.name,p_phone:v.phone.replace(/[^0-9]/g,'').replace(/^0/,'62'),p_email:user.email??v.email,p_description:v.description,p_deadline:v.deadline||null});
 if(r.error)return {ok:false,message:'Pemesanan gagal. Periksa harga terbaru atau hubungi admin.'};
 return {ok:true,number:String(r.data)};
}
