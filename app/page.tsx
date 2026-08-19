import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProduct from "@/components/FeaturedProduct";
import ProductMenu from "@/components/ProductMenu";
import WhyGitBake from "@/components/WhyGitBake";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedProduct />
        <ProductMenu />
        <WhyGitBake />
        <HowItWorks />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
