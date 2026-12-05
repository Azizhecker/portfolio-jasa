import { siteConfig } from "@/data/site";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});


export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Creative & Technology Studio`,
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,

  keywords: [
    "AzizBrandEskom",
    "Jasa Desain Grafis",
    "Jasa Pembuatan Website",
    "Website UMKM",
    "Jasa Desain Logo",
    "Jasa Pengolahan Data",
    "Machine Learning",
    "Pelatihan Python",
    "Digital Marketing",
    "Jasa Editing Video",
    "Creative Studio Aceh",
  ],

  authors: [
    {
      name: siteConfig.name,
    },
  ],

  creator: siteConfig.name,

  openGraph: {
    title: `${siteConfig.name} | Creative & Technology Studio`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: "id_ID",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${jakarta.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
