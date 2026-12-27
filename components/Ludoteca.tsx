"use client";

import Link from "next/link";
import { Zap, Brain, Users, BookOpen } from "lucide-react";
import juegos from "@/data/ludoteca.json";
import IMAGENES from "@/data/ludoteca-imagenes.json";

const categorias = [
  {
    Icon: Zap,
    titulo: "Para romper el hielo",
    descripcion: "Juegos ágiles, accesibles y llenos de conversación.",
  },
  {
    Icon: Brain,
    titulo: "Para pensar estrategias",
    descripcion: "Decisiones, planificación y resolución de problemas.",
  },
  {
    Icon: Users,
    titulo: "Para jugar en equipo",
    descripcion: "Cooperación, comunicación y objetivos compartidos.",
  },
  {
    Icon: BookOpen,
    titulo: "Para descubrir historias",
    descripcion: "Narrativa, imaginación y mundos por explorar.",
  },
];

type JuegoMini = { nombre: string; bgg?: string; imagen?: string };

// Juegos que no se muestran en el mosaico (siguen en el catálogo)
const FUERA_DEL_MOSAICO = new Set([
  "Palabrerío", "Contame: Inicios", "Contame", "Vocablos", "Versos Desencontrados: Alfonsina Storni",
  "Listas las Listas", "Doblete", "Desafío Vocablos", "Ping Pong Literario 2", "Invención de Haikus",
  "Ping Pong Literario",
  "Poesía a la Carta: Gustavo Roldán", "Poesía a la Carta: Laura Devetach", "Poesía a la Carta: María Teresa Andruetto",
  "Vinilos", "El Camarero", "Breton", "Efemérides Secretas", "Contame: Terror", "MATCH!",
  "¿Qué Hace un Hombre con una Sardina en la Cabeza?",
]);

// Columnas por tamaño de pantalla (celular / tablet / compu). Las últimas fichas que no completan una fila se ocultan, así nunca quedan huecos.
const COLUMNAS = { base: 11, sm: 16, lg: 22 };

// Mosaico: una miniatura por cada juego que tiene imagen, mezcladas de forma fija (siempre igual)
const portadas = (() => {
  const lista = (juegos as JuegoMini[])
    .filter((j) => !FUERA_DEL_MOSAICO.has(j.nombre))
    .map((j) => {
      const id = j.bgg?.match(/\/(\d+)/)?.[1];
      const src = j.imagen ?? (id ? (IMAGENES as Record<string, string>)[id] : undefined);
      return src ? { nombre: j.nombre, src } : null;
    })
    .filter((x): x is { nombre: string; src: string } => x !== null);
  let seed = 7;
  const azar = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = lista.length - 1; i > 0; i--) {
    const k = Math.floor(azar() * (i + 1));
    [lista[i], lista[k]] = [lista[k], lista[i]];
  }
  return lista;
})();

export default function Ludoteca() {

  return (
    <section id="ludoteca" className="py-20 sm:py-28" style={{ background: 'linear-gradient(180deg, #ECE5D8 0%, #F6F3ED 100%)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-4">
          <p className="font-semibold text-sm uppercase tracking-widest mb-3" style={{ color: '#B5477A' }}>
            Ludoteca
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold mb-6 leading-tight" style={{ color: '#343434' }}>
            La ludoteca de Polifónica
          </h2>
        </div>

        {/* Mosaico de juegos: lleva al catálogo */}
        <Link
          href="/ludoteca"
          aria-label="Explorá todos nuestros juegos: ver el catálogo completo de la ludoteca"
          className="group relative block rounded-2xl overflow-hidden mb-6"
        >
          <style>{`
            @media (max-width: 639px) { .mosaico-juegos > :nth-child(n+${Math.floor(portadas.length / COLUMNAS.base) * COLUMNAS.base + 1}) { display: none; } }
            @media (min-width: 640px) and (max-width: 1023px) { .mosaico-juegos > :nth-child(n+${Math.floor(portadas.length / COLUMNAS.sm) * COLUMNAS.sm + 1}) { display: none; } }
            @media (min-width: 1024px) { .mosaico-juegos > :nth-child(n+${Math.floor(portadas.length / COLUMNAS.lg) * COLUMNAS.lg + 1}) { display: none; } }
          `}</style>
          <div className="mosaico-juegos grid grid-cols-[repeat(11,minmax(0,1fr))] sm:grid-cols-[repeat(16,minmax(0,1fr))] lg:grid-cols-[repeat(22,minmax(0,1fr))] gap-0.5">
            {portadas.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`${p.nombre}-${p.src}`}
                src={p.src}
                alt=""
                loading="lazy"
                onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                className="w-full aspect-square object-cover"
              />
            ))}
          </div>
          <div className="absolute inset-0 flex items-center justify-center transition-colors duration-300 group-hover:bg-[#24503A]/55" style={{ backgroundColor: "rgba(36,80,58,0.18)" }}>
            <span
              className="text-sm sm:text-base font-semibold px-6 py-3 rounded-full shadow-lg transition-transform duration-300 group-hover:scale-105"
              style={{ backgroundColor: "#B5477A", color: "#fff" }}
            >
              Explorá todos nuestros juegos →
            </span>
          </div>
        </Link>

        {/* Texto + badge */}
        <div className="text-center mb-14">
          <p className="text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: '#343434', opacity: 0.75 }}>
            Una colección en permanente crecimiento, con más de 250 juegos seleccionados para crear experiencias de encuentro, aprendizaje y diversión.
          </p>
        </div>

        {/* Tarjetas categorías */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {categorias.map(({ Icon, titulo, descripcion }) => (
            <div
              key={titulo}
              className="rounded-2xl p-6 border"
              style={{ backgroundColor: '#fff', borderColor: '#D2D5F4' }}
            >
              <Icon size={28} className="mb-4" style={{ color: '#B5477A' }} />
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold mb-2" style={{ color: '#343434' }}>
                {titulo}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#343434', opacity: 0.72 }}>
                {descripcion}
              </p>
            </div>
          ))}
        </div>

        {/* Cita destacada */}
        <blockquote
          className="mb-12 pl-5 py-1"
          style={{ borderLeft: '4px solid #B5477A' }}
        >
          <p className="text-lg leading-relaxed italic" style={{ color: '#343434', opacity: 0.8 }}>
            "Cada juego se selecciona según las edades, características y objetivos del grupo. No llevamos siempre los mismos títulos: diseñamos una experiencia diferente para cada encuentro."
          </p>
        </blockquote>

        {/* Párrafo + botones */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-16">
          <p className="text-base leading-relaxed flex-1" style={{ color: '#343434', opacity: 0.75 }}>
            Nuestra ludoteca crece gracias a adquisiciones propias y a la confianza de editoriales y tiendas que acompañan a Polifónica.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="/#colaboraciones"
              className="text-sm font-semibold px-5 py-2.5 rounded-full text-center border-2 transition-opacity hover:opacity-80"
              style={{ borderColor: '#B5477A', color: '#B5477A' }}
            >
              Quiero sumar un juego
            </a>
            <a
              href="/ludoteca"
              className="text-sm font-semibold px-5 py-2.5 rounded-full text-center transition-opacity hover:opacity-80"
              style={{ backgroundColor: '#D2D5F4', color: '#5A3E6B' }}
            >
              Ver la ludoteca completa
            </a>
          </div>
        </div>

        {/* Cierre CTA */}
        <div
          className="rounded-2xl px-8 py-12 text-center"
          style={{ backgroundColor: '#24503A' }}
        >
          <h3 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-white mb-3">
            ¿Querés que llevemos la ludoteca a tu espacio?
          </h3>
          <p className="text-white mb-8 max-w-xl mx-auto" style={{ opacity: 0.82 }}>
            Seleccionamos los juegos adecuados y diseñamos la experiencia para tu grupo.
          </p>
          <a
            href="/programas/club"
            className="inline-block text-sm font-semibold px-7 py-3 rounded-full transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#B5477A', color: '#fff' }}
          >
            Conocé nuestras propuestas
          </a>
        </div>

      </div>
    </section>
  );
}
