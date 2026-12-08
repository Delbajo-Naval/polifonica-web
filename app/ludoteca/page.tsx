import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CatalogoLudoteca from "@/components/CatalogoLudoteca";
import juegos from "@/data/ludoteca.json";

export const metadata: Metadata = {
  title: "Ludoteca — Polifónica",
  description:
    "Catálogo de la ludoteca de Polifónica: más de 200 juegos de mesa para filtrar por cantidad de jugadores, dureza, grupo etario y tipo de juego.",
};

export default function LudotecaPage() {
  return (
    <>
      <header className="border-b" style={{ backgroundColor: "#F6F3ED", borderColor: "#D2D5F4" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo-polifonicafooter.png" alt="Polifónica" width={44} height={44} style={{ objectFit: "contain" }} />
            <span className="font-[family-name:var(--font-playfair)] text-xl font-bold" style={{ color: "#343434" }}>
              Polifónica
            </span>
          </Link>
          <Link
            href="/#ludoteca"
            className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-70"
            style={{ color: "#B5477A" }}
          >
            <ArrowLeft size={16} /> Volver al sitio
          </Link>
        </div>
      </header>

      <main className="py-14 sm:py-20" style={{ backgroundColor: "#F6F3ED" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="font-semibold text-sm uppercase tracking-widest mb-3" style={{ color: "#B5477A" }}>
            Ludoteca
          </p>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold mb-4 leading-tight" style={{ color: "#343434" }}>
            Los {juegos.length} juegos de Polifónica
          </h1>
          <p className="text-lg leading-relaxed mb-10 max-w-2xl" style={{ color: "#343434", opacity: 0.75 }}>
            Filtrá por cantidad de jugadores, dureza, grupo etario o tipo de juego. Cada encuentro arma su propia selección según el grupo y sus objetivos.
          </p>
          <CatalogoLudoteca />
        </div>
      </main>

      <footer className="py-8" style={{ backgroundColor: "#343434" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row gap-3 items-center justify-between text-sm" style={{ color: "#D2D5F4" }}>
          <span>© {new Date().getFullYear()} Polifónica — Luciana Minadeo</span>
          <Link href="/#contacto" className="hover:underline">
            ¿Querés que llevemos la ludoteca a tu espacio? Escribinos
          </Link>
        </div>
      </footer>
    </>
  );
}
