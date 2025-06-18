import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Menu from "@/components/Menu";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-warm-white">
      <Navigation />
      <Hero />
      <About />
      <Products />
      <Menu />
      <Contact />
      <Footer />
    </div>
  );
}
