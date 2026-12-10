import {Suspense} from "react";
import BusinessPage from "@/components/admin/BusinessPage";
type Props={searchParams:Promise<{payment?:string}>};
async function Content({searchParams}:Props){const q=await searchParams;return <BusinessPage table="payments" focusId={q.payment}/>;}
export default function Page(props:Props){return <Suspense fallback={<p>Memuat data...</p>}><Content {...props}/></Suspense>;}
