
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";

import { services } from "../src/data/services";
import { serviceDetails } from "../src/data/packages";
import { projects } from "../src/data/projects";

config({
  path: ".env.local",
});

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL;

const supabaseSecretKey =
  process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseSecretKey) {
  throw new Error(
    "SUPABASE URL atau SECRET KEY belum tersedia."
  );
}

const supabase = createClient(
  supabaseUrl,
  supabaseSecretKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  }
);

async function seedDatabase() {
  console.log("");
  console.log("==============================");
  console.log("AZIZBRANDESKOM DATABASE SEED");
  console.log("==============================");

  // ========================================
  // VALIDATE SOURCE DATA
  // ========================================

  for (const service of services) {
    if (!serviceDetails[service.slug]) {
      throw new Error(
        `Detail layanan tidak ditemukan: ${service.slug}`
      );
    }
  }

  const serviceSlugs = new Set(
    services.map((service) => service.slug)
  );

  for (const project of projects) {
    if (!serviceSlugs.has(project.serviceSlug)) {
      throw new Error(
        `Layanan proyek tidak ditemukan: ${project.slug}`
      );
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)) {
      throw new Error(
        `Slug proyek tidak valid: ${project.slug}`
      );
    }
  }

  // ========================================
  // 1. INSERT SERVICES
  // ========================================

  console.log("");
  console.log("1. Memasukkan data layanan...");

  const serviceRows = services.map(
    (service, index) => {
      const detail =
        serviceDetails[service.slug];

      return {
        slug: service.slug,
        title: service.title,
        category: service.category,
        icon: service.icon,
        description: service.description,

        overview: detail.overview,
        benefits: detail.benefits,

        min_price: service.minPrice,
        max_price: service.maxPrice,

        unit: service.unit,
        is_active: true,
        sort_order: index + 1,
      };
    }
  );

  const {
    data: savedServices,
    error: serviceError,
  } = await supabase
    .from("services")
    .upsert(serviceRows, {
      onConflict: "slug",
    })
    .select("id, slug");

  if (serviceError || !savedServices) {
    throw new Error(
      serviceError?.message ||
      "Gagal memasukkan layanan."
    );
  }

  console.log(
    `Berhasil: ${savedServices.length} layanan.`
  );

  const serviceIdMap = new Map(
    savedServices.map((service) => [
      service.slug,
      service.id,
    ])
  );

  // ========================================
  // 2. INSERT SERVICE PACKAGES
  // ========================================

  console.log("");
  console.log("2. Memasukkan paket layanan...");

  const packageRows = services.flatMap(
    (service) => {
      const detail =
        serviceDetails[service.slug];

      const serviceId =
        serviceIdMap.get(service.slug);

      if (serviceId === undefined) {
        throw new Error(
          `ID layanan tidak ditemukan: ${service.slug}`
        );
      }

      return detail.packages.map((plan) => ({
        id: plan.id,

        service_id: serviceId,

        name: plan.name,
        title: plan.title,
        price: plan.price,

        description: plan.description,
        duration: plan.duration,
        features: plan.features,

        popular: plan.popular ?? false,
        is_active: true,
      }));
    }
  );

  const {
    data: savedPackages,
    error: packageError,
  } = await supabase
    .from("service_packages")
    .upsert(packageRows, {
      onConflict: "id",
    })
    .select("id");

  if (packageError || !savedPackages) {
    throw new Error(
      packageError?.message ||
      "Gagal memasukkan paket."
    );
  }

  console.log(
    `Berhasil: ${savedPackages.length} paket.`
  );

  // ========================================
  // 3. INSERT PROJECTS
  // ========================================

  console.log("");
  console.log("3. Memasukkan portofolio...");

  const projectRows = projects.map(
    (project, index) => ({
      slug: project.slug,
      title: project.title,
      category: project.category,

      description: project.description,
      overview: project.overview,

      year: project.year,
      client: project.client,
      role: project.role,

      technologies: project.technologies,
      features: project.features,

      thumbnail: project.thumbnail || null,
      gallery: project.gallery,

      demo_url: project.demoUrl || null,
      github_url: project.githubUrl || null,

      service_id:
        serviceIdMap.get(project.serviceSlug) ??
        null,

      featured: project.featured,
      is_published: true,
      sort_order: index + 1,
    })
  );

  const {
    data: savedProjects,
    error: projectError,
  } = await supabase
    .from("projects")
    .upsert(projectRows, {
      onConflict: "slug",
    })
    .select("id");

  if (projectError || !savedProjects) {
    throw new Error(
      projectError?.message ||
      "Gagal memasukkan portofolio."
    );
  }

  console.log(
    `Berhasil: ${savedProjects.length} proyek.`
  );

  // ========================================
  // SUMMARY
  // ========================================

  console.log("");
  console.log("==============================");
  console.log("MIGRASI DATABASE BERHASIL");
  console.log("==============================");

  console.table([
    {
      table: "services",
      imported: savedServices.length,
    },
    {
      table: "service_packages",
      imported: savedPackages.length,
    },
    {
      table: "projects",
      imported: savedProjects.length,
    },
  ]);
}

seedDatabase().catch((error: unknown) => {
  console.error(
    error instanceof Error
      ? error.message
      : "Terjadi kesalahan migrasi."
  );

  process.exitCode = 1;
});
