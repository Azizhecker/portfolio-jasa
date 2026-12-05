import "server-only";
import { connection } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";
import type { Service, ServiceDetail, ServicePackage } from "@/types/service";

export async function getPublicCatalog() {
  await connection();
  const supabase = createPublicClient();
  const [s, p] = await Promise.all([
    supabase.from("services").select("id,slug,title,category,icon,description,overview,benefits,min_price,max_price,unit", {count:"exact"}).eq("is_active",true).order("sort_order").order("id").limit(1000),
    supabase.from("service_packages").select("id,service_id,name,title,price,description,duration,features,popular", {count:"exact"}).eq("is_active",true).order("id").limit(1000),
  ]);
  if (s.error || p.error || s.count !== s.data?.length || p.count !== p.data?.length) {
    console.error("Public catalog unavailable", s.error?.code, p.error?.code);
    throw new Error("Katalog layanan sementara tidak tersedia.");
  }
  const services: Service[] = [];
  const serviceDetails: Record<string, ServiceDetail> = Object.create(null);
  for (const row of s.data ?? []) {
    const packages: ServicePackage[] = (p.data ?? []).filter(x => x.service_id === row.id).map(x => ({id:x.id,name:x.name,title:x.title,price:Number(x.price),description:x.description,duration:x.duration,features:x.features,popular:x.popular}));
    const levels = ["Basic", "Standard", "Premium"];
    packages.sort((a,b)=>levels.indexOf(a.name)-levels.indexOf(b.name));
    services.push({id:row.id,slug:row.slug,title:row.title,category:row.category,icon:row.icon,description:row.description,minPrice:packages.length?Math.min(...packages.map(x=>x.price)):Number(row.min_price),maxPrice:packages.length?Math.max(...packages.map(x=>x.price)):Number(row.max_price),unit:row.unit});
    serviceDetails[row.slug] = {overview:row.overview || row.description,benefits:row.benefits ?? [],packages};
  }
  return {services,serviceDetails: {...serviceDetails}};
}
