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
  const cuenta = (k: string) => juegos.filter((j) => j.dureza === k).length;

  return (
    <div
      className={`min-h-screen`}
      style={{ backgroundColor: "#F3EFFA", color: "#2A2140", fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif" }}
    >
      <header className="px-[max(5vw,16px)] pt-5 pb-8 sm:pb-10" style={{ backgroundColor: "#CFE7D3", color: "#183B28" }}>
        <div className="max-w-[1240px] mx-auto">
          <nav className="flex items-center justify-between mb-8">
            <Link href="/" className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-polifonicafooter.png" alt="Polifónica" width={40} height={40} style={{ objectFit: "contain" }} />
              <span className="text-xl font-semibold" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                Polifónica
              </span>
            </Link>
            <Link href="/#ludoteca" className="inline-flex items-center gap-1.5 text-sm font-bold hover:opacity-80">
              <ArrowLeft size={16} /> Volver al sitio
            </Link>
          </nav>
          <h1 className="text-[34px] sm:text-[52px] font-bold leading-[1.05]" style={{ fontFamily: "var(--font-playfair), Georgia, serif", textWrap: "balance" }}>
            Ludoteca Polifónica
          </h1>
          <p className="mt-2 max-w-[62ch] opacity-95">
            {juegos.length} juegos en la ludoteca: {cuenta("L")} livianos, {cuenta("M")} medios y {cuenta("P")} pesados. Filtrá por cantidad de jugadores, dureza, grupo etario o tipo de juego.
          </p>
        </div>
      </header>

      <CatalogoLudoteca />

      <footer className="px-[max(5vw,16px)] py-8" style={{ backgroundColor: "#24503A", color: "#FFFAF1" }}>
        <div className="max-w-[1240px] mx-auto flex flex-col sm:flex-row gap-3 items-center justify-between text-sm">
          <span>© {new Date().getFullYear()} Polifónica — Luciana Minadeo</span>
          <Link href="/#contacto" className="font-bold hover:underline">
            ¿Querés que llevemos la ludoteca a tu espacio? Escribinos
          </Link>
        </div>
      </footer>
    </div>
  );
}
