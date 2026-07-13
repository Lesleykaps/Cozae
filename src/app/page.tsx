import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Featured } from "@/components/sections/Featured";
import { Products } from "@/components/sections/Products";
import { FlashSale } from "@/components/sections/FlashSale";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <div className="relative">
          <Navbar />
          <Hero />
        </div>
        <Featured />
        <Products />
        <FlashSale />
        <Testimonials />
        <Faq />
      </main>

      <Footer />
    </>
  );
}
