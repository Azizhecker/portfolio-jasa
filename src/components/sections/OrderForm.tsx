
"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MessageCircle } from "lucide-react";

import {
  formatRupiah,
} from "@/data/services";

import type { Service, ServiceDetail } from "@/types/service";
import { submitOrder } from "@/app/order/actions";


const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#10141f] px-4 py-3.5 text-sm text-white outline-none focus:border-indigo-500";

export default function OrderForm({services,serviceDetails,whatsapp}: {services: Service[]; serviceDetails: Record<string,ServiceDetail>; whatsapp:string}) {
  const router = useRouter();
  const requestId=useRef("");const locked=useRef(false);
  const [checking,setChecking] = useState(false);
  const [confirmation, setConfirmation] = useState<{number:string; url:string} | null>(null);
  const searchParams = useSearchParams();

  const requestedService =
    searchParams.get("service");

  const initialService =
    services.find(
      (item) => item.slug === requestedService
    ) || services[0];

  const initialPackages =
    serviceDetails[initialService.slug].packages;

  const initialPackage =
    initialPackages.find(
      (item) =>
        item.id === searchParams.get("package")
    ) || initialPackages[0];

  const [serviceSlug, setServiceSlug] = useState(
    initialService.slug
  );

  const [packageId, setPackageId] = useState(
    initialPackage.id
  );

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [deadline, setDeadline] = useState("");
  const [description, setDescription] = useState("");
  const [agreement, setAgreement] = useState(false);
  const [error, setError] = useState("");
  const [invalidLink, setInvalidLink] = useState(Boolean((requestedService && initialService.slug !== requestedService) || (searchParams.get("package") && initialPackage.id !== searchParams.get("package"))));

  const selectedService =
    services.find(
      (item) => item.slug === serviceSlug
    ) || services[0];

  const packages =
    serviceDetails[selectedService.slug].packages;

  const selectedPackage =
    packages.find(
      (item) => item.id === packageId
    ) || packages[0];

  function handleServiceChange(value: string) {
    setInvalidLink(false);
    setServiceSlug(value);
    setPackageId(
      serviceDetails[value].packages[0].id
    );
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    if (locked.current) return;
    setError("");

    if (invalidLink) { setError("Paket pada tautan tidak tersedia. Pilih paket lain secara manual."); return; }
    const adminPhone = whatsapp.replace(/[^0-9]/g, "").replace(/^0/, "62");
    if (!/^62[0-9]{8,15}$/.test(adminPhone)) {
      setError(
        "Nomor WhatsApp bisnis belum dikonfigurasi."
      );
      return;
    }

    if (!agreement) {
      setError(
        "Silakan setujui ketentuan pemesanan."
      );
      return;
    }

    if(name.trim().length<2){setError("Nama minimal 2 karakter.");return;}
    if(!/^(?:62|0)8[0-9]{7,13}$/.test(phone.replace(/[^0-9]/g,""))){setError("Nomor WhatsApp tidak valid.");return;}
    if(description.trim().length<5){setError("Deskripsi proyek minimal 5 karakter.");return;}
    locked.current=true; if(!requestId.current)requestId.current=crypto.randomUUID();
    setChecking(true);
    const whatsappTab = window.open("about:blank", "_blank");
    if (whatsappTab) whatsappTab.opener = null;
    let orderNumber:string;
    try {
      const result=await submitOrder({requestId:requestId.current,slug:selectedService.slug,id:selectedPackage.id,price:selectedPackage.price,name,phone,email,description,deadline,agreement});
      if(!result.ok||!result.number){whatsappTab?.close();setError(result.message??"Pemesanan gagal");locked.current=false;setChecking(false);return;}
      orderNumber=result.number;
    } catch {whatsappTab?.close();setError("Pemesanan gagal. Hubungi admin sebelum mencoba ulang.");locked.current=false;setChecking(false);return;}
    const message = [
      "Halo Admin AzizBrandEskom, saya ingin mengonfirmasi pesanan.",
      `Nomor pesanan: #${orderNumber}`,
      `Nama: ${name.trim()}`,
      `Layanan: ${selectedService.title}`,
      `Paket: ${selectedPackage.title}`,
      `Harga: ${formatRupiah(selectedPackage.price)}`,
      `Estimasi DP 50%: ${formatRupiah(Math.ceil(selectedPackage.price / 2))}`,
      `Deadline: ${deadline || "Belum ditentukan"}`,
      `Deskripsi: ${description.trim()}`,
    ].join("\n");
    const url = `https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`;
    setConfirmation({number:orderNumber,url});
    setChecking(false);
    if (whatsappTab && !whatsappTab.closed) whatsappTab.location.replace(url);
  }

  if (confirmation) return (
    <section className="mx-auto max-w-xl space-y-5 rounded-3xl border border-white/10 bg-[#10141f] p-6 text-center sm:p-8">
      <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400"><MessageCircle size={32}/></div>
      <h2 className="text-2xl font-bold">Pesanan berhasil dibuat!</h2>
      <p className="text-slate-400">Pesanan #{confirmation.number} sudah tersimpan. Kirim pesan yang telah disiapkan ke WhatsApp admin, lalu kembali ke halaman ini.</p>
      <a href={confirmation.url} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white hover:bg-emerald-500"><MessageCircle size={20}/> Buka WhatsApp admin</a>
      <button type="button" onClick={()=>router.replace("/dashboard?view=orders&success="+encodeURIComponent(confirmation.number))} className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-500">Kembali ke akun pelanggan</button>
      <p className="text-xs text-slate-400">Tidak perlu membuat pesanan ulang. Website tidak dapat memeriksa apakah pesan WhatsApp sudah dikirim.</p>
    </section>
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]"
    >

      <div className="space-y-6 rounded-3xl border border-white/10 bg-[#10141f] p-6 md:p-8">

        {invalidLink && <p role="alert" className="text-amber-400">Paket pada tautan tidak tersedia. Pilih layanan atau paket lain sebelum memesan.</p>}
        <h2 className="text-2xl font-bold">
          Informasi Pemesanan
        </h2>

        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-medium"
          >
            Nama Lengkap *
          </label>

          <input
            id="name"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama lengkap Anda"
            className={fieldClass}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">

          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-medium"
            >
              Nomor WhatsApp *
            </label>

            <input
              id="phone"
              type="tel"
              required
              maxLength={25}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="08xxxxxxxxxx"
              className={fieldClass}
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium"
            >
              Email (Opsional)
            </label>

            <input
              id="email"
              type="email"
              maxLength={150}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              className={fieldClass}
            />
          </div>

        </div>

        <div>
          <label
            htmlFor="service"
            className="mb-2 block text-sm font-medium"
          >
            Pilih Layanan *
          </label>

          <select
            id="service"
            value={serviceSlug}
            onChange={(e) =>
              handleServiceChange(e.target.value)
            }
            className={fieldClass}
          >
            {services.map((service) => (
              <option
                key={service.id}
                value={service.slug}
              >
                {service.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="package"
            className="mb-2 block text-sm font-medium"
          >
            Pilih Paket *
          </label>

          <select
            id="package"
            value={packageId}
            onChange={(e) =>
              { setPackageId(e.target.value); setInvalidLink(false); }
            }
            className={fieldClass}
          >
            {packages.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.name} — {formatRupiah(plan.price)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="deadline"
            className="mb-2 block text-sm font-medium"
          >
            Target Deadline
          </label>

          <input
            id="deadline"
            type="date"
            value={deadline}
            onChange={(e) =>
              setDeadline(e.target.value)
            }
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="mb-2 block text-sm font-medium"
          >
            Deskripsi Proyek *
          </label>

          <textarea
            id="description"
            required
            rows={6}
            maxLength={2000}
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            placeholder="Jelaskan kebutuhan proyek Anda secara detail..."
            className={fieldClass}
          />
        </div>

        <label className="flex items-start gap-3">
        <input
            type="checkbox"
            checked={agreement}
            onChange={(e) => setAgreement(e.target.checked)}
            className="mt-1 h-4 w-4 accent-indigo-600"
        />

        <span className="text-sm leading-relaxed text-slate-400">
            Saya telah membaca dan menyetujui{" "}

            <Link
            href="/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 hover:underline"
            >
            Syarat dan Ketentuan
            </Link>

            {" "}serta{" "}

            <Link
            href="/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 hover:underline"
            >
            Kebijakan Privasi
            </Link>

            {" "}AzizBrandEskom.
        </span>
        </label>

      </div>

      <aside className="rounded-3xl border border-indigo-500/20 bg-[#10141f] p-7 lg:sticky lg:top-28">

        <h2 className="mb-6 text-xl font-bold">
          Ringkasan Pesanan
        </h2>

        <p className="text-sm text-slate-500">
          Layanan
        </p>

        <p className="mt-2 font-semibold">
          {selectedService.title}
        </p>

        <p className="mt-6 text-sm text-slate-500">
          Paket
        </p>

        <p className="mt-2 font-semibold">
          {selectedPackage.title}
        </p>

        <div className="my-6 space-y-3 border-y border-white/10 py-6">

          {selectedPackage.features.map((feature) => (
            <p
              key={feature}
              className="text-sm text-slate-400"
            >
              ✓ {feature}
            </p>
          ))}

        </div>

        <div className="flex justify-between gap-3 text-sm text-slate-400">
          <span>Estimasi pengerjaan</span>
          <span>{selectedPackage.duration}</span>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <span className="text-sm text-slate-400">
            Estimasi harga
          </span>

          <span className="text-2xl font-bold">
            {formatRupiah(selectedPackage.price)}
          </span>
        </div>

        <div className="mt-4 flex justify-between text-sm">
          <span className="text-slate-400">
            Estimasi DP 50%
          </span>

          <span className="font-semibold text-indigo-400">
            {formatRupiah(selectedPackage.price / 2)}
          </span>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-5 rounded-lg bg-red-500/10 p-3 text-sm text-red-400"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
            disabled={checking}
          className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-600 px-4 py-4 font-semibold transition hover:bg-emerald-500"
        >
          <MessageCircle size={21} />
          {checking?"Menyimpan pesanan...":"Buat Pesanan"}
        </button>

        <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
          Tidak ada pembayaran otomatis.
          Pesanan akan dikonfirmasi melalui WhatsApp.
        </p>

      </aside>

    </form>
  );
}
