import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contacto from "@/components/Contacto";
import Curaduria from "@/components/Curaduria";

export const metadata: Metadata = {
  title: "Eventos — Polifónica",
  description: "Curaduría y animación con juegos de mesa para cumpleaños, reuniones y eventos privados.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Curaduria />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
