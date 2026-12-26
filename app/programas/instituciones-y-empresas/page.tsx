import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contacto from "@/components/Contacto";
import Instituciones from "@/components/Instituciones";
import Empresas from "@/components/Empresas";

export const metadata: Metadata = {
  title: "Instituciones y empresas — Polifónica",
  description: "Propuestas con juegos de mesa para instituciones privadas y gubernamentales, y jornadas de integración de equipos en empresas.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Instituciones />
        <Empresas />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
