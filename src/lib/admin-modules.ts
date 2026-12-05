
import type {
  AdminColumn,
} from "@/components/admin/AdminDataTable";

interface AdminModuleConfig {
  table: string;
  eyebrow: string;
  title: string;
  description: string;
  tableTitle: string;
  emptyDescription: string;
  columns: AdminColumn[];
}

export const adminModules = {
  packages: {
    table: "service_packages",
    eyebrow: "PACKAGE MANAGEMENT",
    title: "Manajemen Paket Harga",
    description:
      "Pantau paket Basic, Standard, dan Premium untuk seluruh layanan AzizBrandEskom.",
    tableTitle: "Daftar Paket Harga",
    emptyDescription:
      "Paket layanan yang tersedia akan ditampilkan di sini.",
    columns: [
      {
        key: "title",
        aliases: ["name"],
        label: "Nama Paket",
      },
      {
        key: "service_id",
        label: "ID Layanan",
      },
      {
        key: "name",
        label: "Paket",
      },
      {
        key: "price",
        label: "Harga",
        type: "currency",
      },
      {
        key: "duration",
        label: "Durasi",
      },
      {
        key: "is_active",
        label: "Status",
        type: "status",
      },
    ],
  },

  projects: {
    table: "projects",
    eyebrow: "PORTFOLIO MANAGEMENT",
    title: "Manajemen Portofolio",
    description:
      "Pantau seluruh karya, proyek, dan publikasi portofolio AzizBrandEskom.",
    tableTitle: "Daftar Portofolio",
    emptyDescription:
      "Proyek portofolio akan ditampilkan di halaman ini.",
    columns: [
      {
        key: "title",
        label: "Nama Proyek",
      },
      {
        key: "category",
        label: "Kategori",
      },
      {
        key: "client",
        label: "Klien",
      },
      {
        key: "year",
        label: "Tahun",
      },
      {
        key: "is_published",
        label: "Publikasi",
        type: "status",
      },
    ],
  },

  customers: {
    table: "customers",
    eyebrow: "CUSTOMER MANAGEMENT",
    title: "Manajemen Pelanggan",
    description:
      "Pantau informasi pelanggan dan database kontak bisnis.",
    tableTitle: "Daftar Pelanggan",
    emptyDescription:
      "Pelanggan yang terdaftar akan muncul di sini.",
    columns: [
      {
        key: "full_name",
        aliases: ["name"],
        label: "Nama Pelanggan",
      },
      {
        key: "email",
        label: "Email",
      },
      {
        key: "phone",
        aliases: ["whatsapp", "phone_number"],
        label: "Telepon",
      },
      {
        key: "company",
        aliases: ["company_name"],
        label: "Perusahaan",
      },
      {
        key: "created_at",
        label: "Terdaftar",
        type: "date",
      },
    ],
  },

  orders: {
    table: "orders",
    eyebrow: "ORDER MANAGEMENT",
    title: "Manajemen Pesanan",
    description:
      "Pantau pesanan pelanggan, nilai proyek, dan status pengerjaan.",
    tableTitle: "Daftar Pesanan",
    emptyDescription:
      "Belum ada permintaan proyek yang tercatat di database.",
    columns: [
      {
        key: "order_number",
        label: "Nomor Pesanan",
      },
      {
        key: "project_title",
        aliases: ["title"],
        label: "Nama Proyek",
      },
      {
        key: "total_price",
        label: "Total Harga",
        type: "currency",
      },
      {
        key: "status",
        label: "Status",
        type: "status",
      },
      {
        key: "deadline",
        label: "Deadline",
        type: "date",
      },
      {
        key: "created_at",
        label: "Tanggal Masuk",
        type: "date",
      },
    ],
  },

  payments: {
    table: "payments",
    eyebrow: "PAYMENT MANAGEMENT",
    title: "Manajemen Pembayaran",
    description:
      "Pantau transaksi pembayaran, uang muka, pelunasan, dan refund.",
    tableTitle: "Riwayat Pembayaran",
    emptyDescription:
      "Transaksi pembayaran yang tercatat akan ditampilkan di sini.",
    columns: [
      {
        key: "order_id",
        label: "ID Pesanan",
      },
      {
        key: "payment_type",
        label: "Jenis",
        type: "status",
      },
      {
        key: "amount",
        label: "Nominal",
        type: "currency",
      },
      {
        key: "payment_method",
        aliases: ["method"],
        label: "Metode",
      },
      {
        key: "status",
        label: "Status",
        type: "status",
      },
      {
        key: "payment_date",
        aliases: ["paid_at", "created_at"],
        label: "Tanggal",
        type: "date",
      },
    ],
  },

  expenses: {
    table: "expenses",
    eyebrow: "EXPENSE MANAGEMENT",
    title: "Manajemen Pengeluaran",
    description:
      "Pantau biaya operasional, pembelian aset, dan pengeluaran bisnis.",
    tableTitle: "Riwayat Pengeluaran",
    emptyDescription:
      "Pengeluaran bisnis yang tercatat akan muncul di sini.",
    columns: [
      {
        key: "title",
        aliases: ["name", "description"],
        label: "Pengeluaran",
      },
      {
        key: "category",
        label: "Kategori",
      },
      {
        key: "amount",
        label: "Nominal",
        type: "currency",
      },
      {
        key: "expense_date",
        aliases: ["date", "created_at"],
        label: "Tanggal",
        type: "date",
      },
      {
        key: "description",
        label: "Catatan",
      },
    ],
  },

  testimonials: {
    table: "testimonials",
    eyebrow: "TESTIMONIAL MANAGEMENT",
    title: "Manajemen Testimoni",
    description:
      "Pantau ulasan pelanggan dan status publikasi testimoni.",
    tableTitle: "Daftar Testimoni",
    emptyDescription:
      "Testimoni asli pelanggan akan ditampilkan setelah tersedia.",
    columns: [
      {
        key: "customer_name",
        aliases: ["client_name", "name"],
        label: "Pelanggan",
      },
      {
        key: "rating",
        label: "Rating",
      },
      {
        key: "message",
        aliases: [
          "content",
          "review",
          "testimonial",
          "comment",
        ],
        label: "Ulasan",
      },
      {
        key: "is_published",
        aliases: ["status", "is_approved"],
        label: "Status",
        type: "status",
      },
      {
        key: "created_at",
        label: "Tanggal",
        type: "date",
      },
    ],
  },
} satisfies Record<string, AdminModuleConfig>;

export type AdminModuleKey =
  keyof typeof adminModules;
