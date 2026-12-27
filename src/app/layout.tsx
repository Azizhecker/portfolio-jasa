import { siteConfig } from "@/data/site";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const siteUrl = "https://azizbrandeskom.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "AzizBrandEskom – Jasa Desain Grafis & Pembuatan Website",
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,

  applicationName: "AzizBrandEskom",

  keywords: [
    "AzizBrandEskom",
    "Aziz Brand Eskom",
    "Jasa Desain Grafis",
    "Jasa Desain Grafis Aceh",
    "Jasa Pembuatan Website",
    "Jasa Pembuatan Website Aceh",
    "Website UMKM",
    "Jasa Desain Logo",
    "Jasa Desain Poster",
    "Jasa Pengolahan Data",
    "Machine Learning",
    "Pelatihan Python",
    "Digital Marketing",
    "Jasa Editing Video",
    "Creative Studio Aceh",
    "Technology Studio Indonesia",
  ],

  authors: [
    {
      name: "Abdul Aziz, S.Kom",
      url: siteUrl,
    },
  ],

  creator: "Abdul Aziz, S.Kom",
  publisher: siteConfig.name,

  openGraph: {
    title: "AzizBrandEskom – Creative & Technology Studio",
    description: siteConfig.description,
    url: siteUrl,
    siteName: siteConfig.name,
    locale: "id_ID",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "AzizBrandEskom – Creative & Technology Studio",
    description: siteConfig.description,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "Technology and Creative Services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${jakarta.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}