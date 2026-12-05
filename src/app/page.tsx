
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/PublicServices";
import Portfolio from "@/components/sections/Portfolio";
import About from "@/components/sections/About";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>

        <Hero />

        <Services />

        <Portfolio />

        <About />

        <HowItWorks />

        <Testimonials />

        <FAQ />

        <Contact />

      </main>

      <Footer />
    </>
  );
}
