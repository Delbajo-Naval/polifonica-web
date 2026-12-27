"use client";

import { useState, useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const fotos = [
  { src: "magic-meeting-hogwarts-2026.jpg", alt: "Presentación de Código Secreto: Regreso a Hogwarts (Devir Argentina) en Magic Meeting (Colegio San José), Julio 2026" },
  { src: "city-kids-devoto-2026.jpg", alt: "Presentación de Laberinto Mágico, Escalera Encantada y Fantasma Blitz (Devir Argentina) en City Kids (Devoto), Agosto 2026" },
  { src: "devir-equipo-evento.jpg", alt: "Equipo de Devir Argentina en un evento de juegos de mesa" },
  { src: "polifonica-foto1.jpg", alt: "Club de juegos de mesa, Polifónica", position: 'center 20%' },
  { src: "desarrollo-competencias-secundario-2023.jpg", alt: "Desarrollo de competencias y educación emocional, Nivel Secundario" },
  { src: "semana-estudiante-epja-2025.jpg", alt: "Semana del estudiante, secundario EPJA, 2025" },
  { src: "tardes-posadas-plaza-shopping-2025.jpg", alt: "Tardes de juegos de mesa en Posadas Plaza Shopping" },
  { src: "evento-bambino-juegos-2025.jpg", alt: "Evento con Bambino Juegos y Juguetes, 2025" },
  { src: "tardes-posadas-plaza-shopping-familias-2025.jpg", alt: "Tardes de juegos en familia, Posadas Plaza Shopping" },
  { src: "tardes-posadas-plaza-shopping-2025-b.jpg", alt: "Tardes de juegos de mesa en Posadas Plaza Shopping" },
  { src: "club-juegos-adolescentes-2024.jpg", alt: "Club de juegos de mesa para adolescentes, 2024" },
  { src: "animacion-cumpleanos-2025.jpg", alt: "Animación de cumpleaños con juegos de mesa, 2025" },
  { src: "congreso-nacional-literaturas-2024.jpg", alt: "Congreso Nacional de Literaturas, 2024" },
  { src: "tardes-club-ajedrez-2025.jpg", alt: "Tardes de juegos de mesa en el Club del Ajedrez" },
  { src: "juegos-mesa-aula-2022.jpg", alt: "Juegos de mesa en el aula, 2022" },
  { src: "proyecto-creacion-juegos-mesa-2023.jpg", alt: "Proyecto de creación de juegos de mesa, etapa inicial" },
  { src: "club-juegos-adolescentes-invierno-2025.jpg", alt: "Club de juegos de mesa, edición invierno 2025" },
  { src: "club-juegos-adolescentes-posadas-2023-b.jpg", alt: "Club de juegos de mesa para adolescentes, 2023" },
  { src: "torneo-tichu-manija-fest-2026-a.jpg", alt: "Entrega de premio, torneo de Tichu en Manija Fest, 2026" },
  { src: "torneo-tichu-manija-fest-2026-b.jpg", alt: "Torneo de Tichu en Manija Fest, 2026" },
  { src: "devir-pockets-posadas-plaza-2025.jpg", alt: "Presentación de Devir Pockets en Posadas Plaza Shopping" },
];

export default function Galeria() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const prev = () => setSelectedIndex((i) => (i === null ? 0 : (i - 1 + fotos.length) % fotos.length));
  const next = () => setSelectedIndex((i) => (i === null ? 0 : (i + 1) % fotos.length));
  const close = () => setSelectedIndex(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex]);

  const current = selectedIndex !== null ? fotos[selectedIndex] : null;

  return (
    <div id="galeria">
      <div>
        <div className="text-center mb-8">
          <h3 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold" style={{ color: '#343434' }}>
            Polifónica en imágenes
          </h3>
        </div>

        {/* Carrusel */}
        <div className="relative">
          <div
            ref={trackRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2"
            style={{ scrollbarWidth: 'none' }}
          >
            {fotos.map((foto, i) => (
              <div
                key={foto.src}
                className="snap-start shrink-0 rounded-xl overflow-hidden basis-[85%] sm:basis-[46%] lg:basis-[32%]"
                style={{ aspectRatio: '4/3', cursor: 'pointer' }}
                onClick={() => setSelectedIndex(i)}
              >
                <img
                  src={`/images/galeria-polifonica/${foto.src}`}
                  alt={foto.alt}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: foto.position || 'center', display: 'block' }}
                />
              </div>
            ))}
          </div>
          <button
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-white hover:opacity-80 transition-opacity"
            style={{ backgroundColor: 'rgba(52,52,52,0.65)' }}
            onClick={() => scrollBy(-1)}
            aria-label="Fotos anteriores"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-white hover:opacity-80 transition-opacity"
            style={{ backgroundColor: 'rgba(52,52,52,0.65)' }}
            onClick={() => scrollBy(1)}
            aria-label="Fotos siguientes"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {current !== null && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.85)' }}
          onClick={close}
        >
          {/* Botón cerrar */}
          <button
            className="absolute top-4 right-4 text-white hover:opacity-70 transition-opacity"
            onClick={close}
            aria-label="Cerrar"
          >
            <X size={32} />
          </button>

          {/* Flecha izquierda */}
          {fotos.length > 1 && (
            <button
              className="absolute left-3 sm:left-6 text-white hover:opacity-70 transition-opacity rounded-full p-2"
              style={{ backgroundColor: 'rgba(255,255,255,0.15)', top: '50%', transform: 'translateY(-50%)' }}
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Anterior"
            >
              <ChevronLeft size={32} />
            </button>
          )}

          {/* Imagen ampliada */}
          <div
            className="flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={`/images/galeria-polifonica/${current.src}`}
              alt={current.alt}
              style={{ maxWidth: '90vw', maxHeight: '80vh', objectFit: 'contain', borderRadius: '12px' }}
            />
            <p className="text-white text-sm text-center opacity-80 max-w-lg">
              {current.alt}
            </p>
            <p className="text-white text-xs opacity-40">
              {selectedIndex + 1} / {fotos.length}
            </p>
          </div>

          {/* Flecha derecha */}
          {fotos.length > 1 && (
            <button
              className="absolute right-3 sm:right-6 text-white hover:opacity-70 transition-opacity rounded-full p-2"
              style={{ backgroundColor: 'rgba(255,255,255,0.15)', top: '50%', transform: 'translateY(-50%)' }}
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Siguiente"
            >
              <ChevronRight size={32} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
