
import { NextResponse } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";

export async function GET() {
  try {
    const supabase = createPublicClient();

    const [
      servicesResult,
      packagesResult,
      projectsResult,
    ] = await Promise.all([
      supabase
        .from("services")
        .select("id", {
          count: "exact",
          head: true,
        }),

      supabase
        .from("service_packages")
        .select("id", {
          count: "exact",
          head: true,
        }),

      supabase
        .from("projects")
        .select("id", {
          count: "exact",
          head: true,
        }),
    ]);

    if (
      servicesResult.error ||
      packagesResult.error ||
      projectsResult.error
    ) {
      return NextResponse.json(
        {
          status: "error",
          database: "disconnected",
        },
        {
          status: 503,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    return NextResponse.json(
      {
        status: "success",
        application: "AzizBrandEskom",
        database: "connected",
        data: {
          services: servicesResult.count ?? 0,
          packages: packagesResult.count ?? 0,
          projects: projectsResult.count ?? 0,
        },
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch {
    return NextResponse.json(
      {
        status: "error",
        database: "disconnected",
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
