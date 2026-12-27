
export const siteConfig = {
  name: "AzizBrandEskom",

  shortName: "ABE",

  tagline: "Creative Ideas. Digital Solutions.",

  description:
  "AzizBrandEskom adalah Creative & Technology Studio di Aceh yang menyediakan jasa desain grafis, pembuatan website, desain logo, multimedia, pengolahan data, dan solusi digital profesional untuk bisnis dan UMKM di Indonesia.",

  whatsapp:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",

  email:
    process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "",

  location: "Aceh, Indonesia",
};

export function whatsappLink(service?: string) {
  const message = service
    ? `Halo ${siteConfig.name}, saya tertarik dengan layanan ${service}. Boleh informasi lebih lanjut?`
    : `Halo ${siteConfig.name}, saya ingin berkonsultasi mengenai layanan digital.`;

  if (!siteConfig.whatsapp) {
    return "/#contact";
  }

  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}
