import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";
export async function proxy(request: NextRequest) { return await updateSession(request); }
export const config = { matcher: ["/admin/:path*", "/account", "/order", "/dashboard/:path*", "/api/payment-proof/:path*", "/api/project-file/:path*"] };
