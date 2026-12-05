
"use client";

import {
  useState,
  type FormEvent,
} from "react";

import {
  X,
  Save,
  Plus,
  Trash2,
  LoaderCircle,
} from "lucide-react";

import type {
  AdminPackage,
  AdminServiceOption,
  PackageInput,
  PackageLevel,
} from "@/types/admin-package";

interface PackageFormProps {
  services: AdminServiceOption[];
  initialData: AdminPackage | null;
  busy: boolean;
  onClose: () => void;
  onSubmit: (data: PackageInput) => Promise<void>;
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#080b12] px-4 py-3 text-sm text-white outline-none focus:border-indigo-500 disabled:opacity-50";

const labelClass =
  "mb-2 block text-sm font-medium text-slate-300";

export default function PackageForm({
  services,
  initialData,
  busy,
  onClose,
  onSubmit,
}: PackageFormProps) {
  const [serviceId, setServiceId] = useState(
    initialData?.service_id ??
      services[0]?.id ??
      0
  );

  const [name, setName] =
    useState<PackageLevel>(
      initialData?.name ?? "Basic"
    );

  const [title, setTitle] = useState(
    initialData?.title ?? ""
  );

  const [price, setPrice] = useState(
    initialData
      ? String(initialData.price)
      : ""
  );

  const [description, setDescription] =
    useState(initialData?.description ?? "");

  const [duration, setDuration] = useState(
    initialData?.duration ?? ""
  );

  const [features, setFeatures] = useState(
    initialData?.features.length
      ? [...initialData.features]
      : [""]
  );

  const [popular, setPopular] = useState(
    initialData?.popular ?? false
  );

  const [isActive, setIsActive] = useState(
    initialData?.is_active ?? true
  );

  const [error, setError] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (busy) return;

    setError("");

    const cleanFeatures = features
      .map((feature) => feature.trim())
      .filter(Boolean);

    const amount = Number(price);

    if (!serviceId) {
      setError("Pilih layanan terlebih dahulu.");
      return;
    }

    if (
      !price.trim() ||
      !Number.isSafeInteger(amount) ||
      amount < 0
    ) {
      setError("Masukkan harga yang valid.");
      return;
    }

    if (!cleanFeatures.length) {
      setError("Tambahkan minimal satu fitur paket.");
      return;
    }

    await onSubmit({
      service_id: serviceId,
      name,
      title: title.trim(),
      price: amount,
      description: description.trim(),
      duration: duration.trim(),
      features: cleanFeatures,
      popular,
      is_active: isActive,
    });
  }

  return (
    <section className="rounded-2xl border border-indigo-500/30 bg-[#10141f]">
      <div className="flex items-center justify-between border-b border-white/10 p-6">
        <div>
          <h2 className="text-xl font-bold">
            {initialData
              ? "Edit Paket Harga"
              : "Tambah Paket Harga"}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Lengkapi informasi paket layanan.
          </p>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={onClose}
          aria-label="Tutup form"
          className="rounded-lg p-2 text-slate-400 hover:bg-white/5"
        >
          <X size={22} />
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 p-6"
      >
        <fieldset
          disabled={busy}
          className="space-y-6"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="package-service"
                className={labelClass}
              >
                Layanan
              </label>

              <select
                id="package-service"
                value={serviceId}
                disabled={Boolean(initialData)}
                onChange={(event) =>
                  setServiceId(
                    Number(event.target.value)
                  )
                }
                className={inputClass}
                required
              >
                <option value={0}>
                  Pilih layanan
                </option>

                {services.map((service) => (
                  <option
                    key={service.id}
                    value={service.id}
                  >
                    {service.title}
                    {!service.is_active
                      ? " (Nonaktif)"
                      : ""}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="package-level"
                className={labelClass}
              >
                Level Paket
              </label>

              <select
                id="package-level"
                value={name}
                onChange={(event) =>
                  setName(
                    event.target.value as PackageLevel
                  )
                }
                className={inputClass}
              >
                <option value="Basic">
                  Basic
                </option>

                <option value="Standard">
                  Standard
                </option>

                <option value="Premium">
                  Premium
                </option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="package-title"
              className={labelClass}
            >
              Nama Paket
            </label>

            <input
              id="package-title"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              placeholder="Contoh: Business Growth"
              minLength={3}
              maxLength={150}
              className={inputClass}
              required
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="package-price"
                className={labelClass}
              >
                Harga (Rupiah)
              </label>

              <input
                id="package-price"
                type="number"
                min={0}
                step={1}
                max={Number.MAX_SAFE_INTEGER}
                value={price}
                onChange={(event) =>
                  setPrice(event.target.value)
                }
                placeholder="500000"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label
                htmlFor="package-duration"
                className={labelClass}
              >
                Durasi Pengerjaan
              </label>

              <input
                id="package-duration"
                value={duration}
                onChange={(event) =>
                  setDuration(event.target.value)
                }
                placeholder="Contoh: 3–5 hari"
                maxLength={100}
                className={inputClass}
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="package-description"
              className={labelClass}
            >
              Deskripsi Paket
            </label>

            <textarea
              id="package-description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              rows={4}
              minLength={5}
              maxLength={5000}
              placeholder="Jelaskan paket layanan..."
              className={inputClass}
              required
            />
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold">
                Fitur Paket
              </h3>

              <button
                type="button"
                disabled={features.length >= 50}
                onClick={() =>
                  setFeatures((previous) => [
                    ...previous,
                    "",
                  ])
                }
                className="inline-flex items-center gap-2 text-sm text-indigo-400 disabled:opacity-50"
              >
                <Plus size={16} />
                Tambah Fitur
              </button>
            </div>

            <div className="space-y-3">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
                >
                  <input
                    value={feature}
                    aria-label={`Fitur ${index + 1}`}
                    onChange={(event) =>
                      setFeatures((previous) =>
                        previous.map((item, i) =>
                          i === index
                            ? event.target.value
                            : item
                        )
                      )
                    }
                    placeholder={`Fitur ${index + 1}`}
                    maxLength={500}
                    className={inputClass}
                  />

                  <button
                    type="button"
                    disabled={features.length === 1}
                    onClick={() =>
                      setFeatures((previous) =>
                        previous.filter(
                          (_, i) => i !== index
                        )
                      )
                    }
                    aria-label={`Hapus fitur ${index + 1}`}
                    className="rounded-xl bg-red-500/10 p-3 text-red-400 disabled:opacity-30"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 p-4">
              <input
                type="checkbox"
                checked={popular}
                onChange={(event) =>
                  setPopular(event.target.checked)
                }
                className="mt-1 h-4 w-4 accent-indigo-500"
              />

              <div>
                <p className="text-sm font-semibold">
                  Paket Rekomendasi
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Tandai sebagai paket unggulan.
                </p>
              </div>
            </label>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 p-4">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(event) =>
                  setIsActive(event.target.checked)
                }
                className="mt-1 h-4 w-4 accent-indigo-500"
              />

              <div>
                <p className="text-sm font-semibold">
                  Paket Aktif
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Izinkan paket tersedia untuk publik.
                </p>
              </div>
            </label>
          </div>
        </fieldset>

        {error && (
          <p
            role="alert"
            className="rounded-xl bg-red-500/10 p-4 text-sm text-red-400"
          >
            {error}
          </p>
        )}

        <div className="flex flex-wrap justify-end gap-3 border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            className="rounded-xl border border-white/10 px-6 py-3 text-sm text-slate-300 hover:bg-white/5"
          >
            Batal
          </button>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
          >
            {busy ? (
              <LoaderCircle
                size={18}
                className="animate-spin"
              />
            ) : (
              <Save size={18} />
            )}

            {busy
              ? "Menyimpan..."
              : "Simpan Paket"}
          </button>
        </div>
      </form>
    </section>
  );
}
