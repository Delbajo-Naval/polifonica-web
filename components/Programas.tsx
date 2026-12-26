import Link from "next/link";
import { Dices, Building2, PartyPopper, ArrowRight } from "lucide-react";

const programas = [
  {
    Icon: Dices,
    titulo: "Club de juegos de mesa",
    subtitulo: "Adolescentes y adultos",
    texto: "Encuentros presenciales con curaduría especializada y mediación pedagógica activa.",
    href: "/programas/club",
  },
  {
    Icon: Building2,
    titulo: "Instituciones y empresas",
    subtitulo: "Privadas y gubernamentales",
    texto: "Propuestas con fundamentación pedagógica para instituciones y jornadas de integración de equipos.",
    href: "/programas/instituciones-y-empresas",
  },
  {
    Icon: PartyPopper,
    titulo: "Eventos",
    subtitulo: "Cumpleaños y encuentros",
    texto: "Curaduría y animación con juegos de mesa para tu cumpleaños, reunión o evento privado.",
    href: "/programas/eventos",
  },
];

export default function Programas() {
  return (
    <section id="programas" className="py-20 sm:py-28" style={{ backgroundColor: '#F6F3ED' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="font-semibold text-sm uppercase tracking-widest mb-3" style={{ color: '#B5477A' }}>
            Programas
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold mb-4" style={{ color: '#343434' }}>
            Juegos de mesa para cada encuentro
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {programas.map(({ Icon, titulo, subtitulo, texto, href }) => (
            <Link
              key={href}
              href={href}
              className="group bg-white rounded-2xl p-8 border flex flex-col gap-4 hover:shadow-md transition-shadow"
              style={{ borderColor: '#D2D5F4' }}
            >
              <Icon size={36} style={{ color: '#B5477A' }} />
              <div>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold" style={{ color: '#343434' }}>{titulo}</h3>
                <p className="text-sm font-semibold mt-1" style={{ color: '#B5477A' }}>{subtitulo}</p>
              </div>
              <p className="leading-relaxed flex-1" style={{ color: '#343434', opacity: 0.75 }}>{texto}</p>
              <span className="inline-flex items-center gap-2 font-semibold" style={{ color: '#B5477A' }}>
                Conocé más <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
