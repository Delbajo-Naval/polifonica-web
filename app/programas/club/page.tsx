import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contacto from "@/components/Contacto";
import Programa from "@/components/Programa";

export const metadata: Metadata = {
  title: "Club de juegos de mesa — Polifónica",
  description: "Club de juegos de mesa para adolescentes y adultos, con curaduría especializada y mediación pedagógica.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Programa />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
