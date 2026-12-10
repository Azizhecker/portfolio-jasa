import {Suspense} from "react";
import BusinessPage from "@/components/admin/BusinessPage";
type Props={searchParams:Promise<{order?:string}>};
async function Content({searchParams}:Props){const q=await searchParams;return <BusinessPage table="orders" focusId={q.order}/>;}
export default function Page(props:Props){return <Suspense fallback={<p>Memuat data...</p>}><Content {...props}/></Suspense>;}
