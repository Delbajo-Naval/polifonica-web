import Programa from "@/components/Programa";
import Instituciones from "@/components/Instituciones";
import Empresas from "@/components/Empresas";
import Curaduria from "@/components/Curaduria";

export default function Programas() {
  return (
    <div id="programas">
      <div className="pt-20 sm:pt-28 pb-4 text-center px-4" style={{ backgroundColor: '#F6F3ED' }}>
        <p className="font-semibold text-sm uppercase tracking-widest mb-3" style={{ color: '#B5477A' }}>
          Programas
        </p>
        <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold mb-4" style={{ color: '#343434' }}>
          Juegos de mesa para cada encuentro
        </h2>
        <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: '#343434', opacity: 0.7 }}>
          Un club para adolescentes y adultos, propuestas para instituciones privadas y gubernamentales,
          integración de equipos en empresas, y curaduría y animación para eventos y cumpleaños.
        </p>
      </div>
      <Programa />
      <Instituciones />
      <Empresas />
      <Curaduria />
    </div>
  );
}
