import type { Metadata } from "next";
import Link from "next/link";
import { Fredoka, Nunito_Sans } from "next/font/google";
import { ArrowLeft } from "lucide-react";
import CatalogoLudoteca, { Estante } from "@/components/CatalogoLudoteca";
import juegos from "@/data/ludoteca.json";

const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"], weight: ["500", "600", "700"] });
const nunito = Nunito_Sans({ variable: "--font-nunito", subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  title: "Ludoteca — Polifónica",
  description:
    "Catálogo de la ludoteca de Polifónica: más de 200 juegos de mesa para filtrar por cantidad de jugadores, dureza, grupo etario y tipo de juego.",
};

export default function LudotecaPage() {
  const cuenta = (k: string) => juegos.filter((j) => j.dureza === k).length;

  return (
    <div
      className={`${fredoka.variable} ${nunito.variable} min-h-screen`}
      style={{ backgroundColor: "#F3EFFA", color: "#2A2140", fontFamily: "var(--font-nunito), system-ui, sans-serif" }}
    >
      <header className="px-[max(5vw,16px)] pt-5 pb-8 sm:pb-10" style={{ backgroundColor: "#8E72C9", color: "#fff" }}>
        <div className="max-w-[1240px] mx-auto">
          <nav className="flex items-center justify-between mb-8">
            <Link href="/" className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-polifonicafooter.png" alt="Polifónica" width={40} height={40} style={{ objectFit: "contain" }} />
              <span className="text-xl font-semibold" style={{ fontFamily: "var(--font-fredoka)" }}>
                Polifónica
              </span>
            </Link>
            <Link href="/#ludoteca" className="inline-flex items-center gap-1.5 text-sm font-bold hover:opacity-80">
              <ArrowLeft size={16} /> Volver al sitio
            </Link>
          </nav>
          <h1 className="text-[34px] sm:text-[52px] font-bold leading-[1.05]" style={{ fontFamily: "var(--font-fredoka)", textWrap: "balance" }}>
            Ludoteca Polifónica
          </h1>
          <p className="mt-2 max-w-[62ch] opacity-95">
            {juegos.length} juegos en la ludoteca: {cuenta("L")} livianos, {cuenta("M")} medios y {cuenta("P")} pesados. Filtrá por cantidad de jugadores, dureza, grupo etario o tipo de juego.
          </p>
          <Estante />
        </div>
      </header>

      <CatalogoLudoteca />

      <footer className="px-[max(5vw,16px)] py-8" style={{ backgroundColor: "#5B3F9A", color: "#FFFAF1" }}>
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
