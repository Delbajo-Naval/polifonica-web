import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import QuienesSomos from "@/components/QuienesSomos";
import Programas from "@/components/Programas";
import Colaboraciones from "@/components/Colaboraciones";
import Ludoteca from "@/components/Ludoteca";
import Portfolio from "@/components/Portfolio";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <QuienesSomos />
        <Programas />
        <Ludoteca />
        <Colaboraciones />
        <Portfolio />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
