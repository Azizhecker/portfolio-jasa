
"use client";

import Link from "next/link";

import {
  useActionState,
  useState,
} from "react";

import {
  Save,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import {
  createService,
  updateService,
} from "@/app/admin/(protected)/services/actions";

interface ServiceData {
  id: number;
  title: string;
  slug: string;
  category: string;
  icon: string;
  description: string;
  overview: string;
  benefits: string[];
  min_price: number;
  max_price: number;
  unit: string;
  sort_order: number;
  is_active: boolean;
}

interface ServiceFormProps {
  service?: ServiceData;
}

const categories = [
  "Graphic Design",
  "Multimedia",
  "Web Development",
  "Data & Technology",
  "Digital Marketing",
];

const icons = [
  "palette",
  "pen-tool",
  "file-text",
  "video",
  "heart",
  "building",
  "store",
  "chart",
  "code",
  "smartphone",
];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#080b12] px-4 py-3 text-sm outline-none focus:border-indigo-500";

const labelClass =
  "mb-3 block text-sm font-medium";

function generateSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function ServiceForm({
  service,
}: ServiceFormProps) {
  const editing = Boolean(service);

  const [title, setTitle] = useState(
    service?.title ?? ""
  );

  const [slug, setSlug] = useState(
    service?.slug ?? ""
  );

  const [state, formAction, pending] =
    useActionState(
      editing
        ? updateService
        : createService,
      {
        error: "",
      }
    );

  return (
    <form
      action={formAction}
      className="space-y-6"
    >
      {service && (
        <input
          type="hidden"
          name="id"
          value={service.id}
        />
      )}

      {state.error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
        >
          <AlertCircle size={20} />
          {state.error}
        </div>
      )}

      {/* GENERAL INFORMATION */}
      <section className="rounded-2xl border border-white/10 bg-[#10141f] p-6">

        <h2 className="mb-6 text-xl font-bold">
          Informasi Layanan
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

          <div>
            <label
              htmlFor="title"
              className={labelClass}
            >
              Nama Layanan *
            </label>

            <input
              id="title"
              name="title"
              value={title}
              required
              onChange={(event) => {
                const value =
                  event.target.value;

                setTitle(value);

                if (!editing) {
                  setSlug(
                    generateSlug(value)
                  );
                }
              }}
              className={inputClass}
              placeholder="Contoh: Desain Banner"
            />
          </div>

          <div>
            <label
              htmlFor="slug"
              className={labelClass}
            >
              Slug URL *
            </label>

            <input
              id="slug"
              name="slug"
              value={slug}
              required
              onChange={(event) =>
                setSlug(event.target.value)
              }
              className={inputClass}
            />

            <p className="mt-2 break-all text-xs text-slate-500">
              /services/{slug}
            </p>
          </div>

          <div>
            <label
              htmlFor="category"
              className={labelClass}
            >
              Kategori *
            </label>

            <select
              id="category"
              name="category"
              defaultValue={
                service?.category ??
                categories[0]
              }
              className={inputClass}
            >
              {Array.from(
                new Set([
                  ...categories,
                  ...(service?.category
                    ? [service.category]
                    : []),
                ])
              ).map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="icon"
              className={labelClass}
            >
              Ikon Layanan
            </label>

            <select
              id="icon"
              name="icon"
              defaultValue={
                service?.icon ?? "code"
              }
              className={inputClass}
            >
              {icons.map((icon) => (
                <option
                  key={icon}
                  value={icon}
                >
                  {icon}
                </option>
              ))}
            </select>
          </div>

        </div>

        <div className="mt-6">
          <label
            htmlFor="description"
            className={labelClass}
          >
            Deskripsi Singkat *
          </label>

          <textarea
            id="description"
            name="description"
            required
            rows={3}
            defaultValue={
              service?.description ?? ""
            }
            className={inputClass}
          />
        </div>

        <div className="mt-6">
          <label
            htmlFor="overview"
            className={labelClass}
          >
            Deskripsi Lengkap
          </label>

          <textarea
            id="overview"
            name="overview"
            rows={6}
            defaultValue={
              service?.overview ?? ""
            }
            className={inputClass}
          />
        </div>

        <div className="mt-6">
          <label
            htmlFor="benefits"
            className={labelClass}
          >
            Manfaat Layanan
          </label>

          <textarea
            id="benefits"
            name="benefits"
            rows={5}
            defaultValue={
              service?.benefits.join("\n") ??
              ""
            }
            placeholder={
              "Desain profesional\nPengerjaan terstruktur\nDukungan revisi"
            }
            className={inputClass}
          />

          <p className="mt-2 text-xs text-slate-500">
            Masukkan satu manfaat pada setiap baris.
          </p>
        </div>

      </section>

      {/* PRICE */}
      <section className="rounded-2xl border border-white/10 bg-[#10141f] p-6">

        <h2 className="mb-6 text-xl font-bold">
          Harga Layanan
        </h2>

        <p className="mb-4 text-sm text-slate-400">Jika ada paket aktif, rentang harga mengikuti paket secara otomatis setelah migrasi sinkronisasi harga. Jika tidak ada, harga dapat diatur manual.</p>
        <div className="grid gap-6 md:grid-cols-3">

          <div>
            <label
              htmlFor="min_price"
              className={labelClass}
            >
              Harga Minimum (Rp)
            </label>

            <input
              id="min_price"
              name="min_price"
              type="number"
              min={0}
              step={1}
              required
              defaultValue={
                service?.min_price ?? 0
              }
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="max_price"
              className={labelClass}
            >
              Harga Maksimum (Rp)
            </label>

            <input
              id="max_price"
              name="max_price"
              type="number"
              min={0}
              step={1}
              required
              defaultValue={
                service?.max_price ?? 0
              }
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="unit"
              className={labelClass}
            >
              Satuan Harga
            </label>

            <select
              id="unit"
              name="unit"
              defaultValue={
                service?.unit ?? "proyek"
              }
              className={inputClass}
            >
              <option value="proyek">
                Per Proyek
              </option>

              <option value="sesi">
                Per Sesi
              </option>

              <option value="bulan">
                Per Bulan
              </option>
            </select>
          </div>

        </div>

        <p className="mt-5 text-xs text-slate-500">
          Perubahan rentang harga tidak otomatis
          mengubah harga setiap paket layanan.
        </p>

      </section>

      {/* SETTINGS */}
      <section className="rounded-2xl border border-white/10 bg-[#10141f] p-6">

        <h2 className="mb-6 text-xl font-bold">
          Pengaturan Layanan
        </h2>

        <div className="max-w-xs">
          <label
            htmlFor="sort_order"
            className={labelClass}
          >
            Urutan Tampilan
          </label>

          <input
            id="sort_order"
            name="sort_order"
            type="number"
            min={0}
            step={1}
            defaultValue={
              service?.sort_order ?? 0
            }
            className={inputClass}
          />
        </div>

        <label className="mt-6 flex cursor-pointer items-center gap-4 rounded-xl border border-white/10 p-4">

          <input
            name="is_active"
            type="checkbox"
            defaultChecked={
              service?.is_active ?? false
            }
            className="h-5 w-5 accent-indigo-600"
          />

          <div>
            <p className="font-medium">
              Aktifkan Layanan
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Izinkan layanan dibaca melalui API publik.
            </p>
          </div>

        </label>

      </section>

      {/* BUTTONS */}
      <div className="flex flex-wrap justify-end gap-4">

        <Link
          href="/admin/services"
          className="rounded-xl border border-white/10 px-6 py-3 text-sm font-medium hover:bg-white/5"
        >
          Batal
        </Link>

        <button
          type="submit"
          disabled={pending}
          className="flex items-center gap-3 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold hover:bg-indigo-500 disabled:opacity-60"
        >
          {pending ? (
            <LoaderCircle
              size={19}
              className="animate-spin"
            />
          ) : (
            <Save size={19} />
          )}

          {pending
            ? "Menyimpan..."
            : editing
              ? "Simpan Perubahan"
              : "Tambah Layanan"}
        </button>

      </div>

    </form>
  );
}
