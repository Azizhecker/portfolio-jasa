import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/PublicServices";
import Portfolio from "@/components/sections/Portfolio";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

const siteUrl = "https://azizbrandeskom.vercel.app";

export const metadata: Metadata = {
  alternates: {
    canonical: siteUrl,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "AzizBrandEskom",
      alternateName: "ABE",
      url: siteUrl,
      description: siteConfig.description,
      founder: {
        "@type": "Person",
        name: "Abdul Aziz",
      },
      areaServed: {
        "@type": "Country",
        name: "Indonesia",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "AzizBrandEskom",
      alternateName: "ABE",
      url: siteUrl,
      inLanguage: "id-ID",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <Navbar />

      <main>
        <Hero />
        <Services />
        <Portfolio />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  );
}