import { Suspense } from "react";
import { getPublicCatalog } from "@/lib/public-catalog";
import Services from "./Services";
async function Content() {
  const {services} = await getPublicCatalog();
  return <Services services={services}/>;
}
export default function PublicServices() {
  return <Suspense fallback={<p className="p-10 text-center text-slate-400">Memuat layanan...</p>}><Content/></Suspense>;
}
