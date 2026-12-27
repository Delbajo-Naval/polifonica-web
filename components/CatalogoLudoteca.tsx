"use client";

import { useMemo, useState } from "react";
import { Search, X, Dices } from "lucide-react";
import juegos from "@/data/ludoteca.json";
import IMAGENES from "@/data/ludoteca-imagenes.json";
import RANKING from "@/data/ludoteca-ranking.json";

type Juego = {
  nombre: string;
  nombreBGG?: string;
  imagen?: string;
  jugadores: [number, number | null] | null;
  recomendado?: number[];
  ideal?: number[];
  peso?: number;
  dureza: "L" | "M" | "P" | null;
  tipos: string[];
  descripcion?: string;
  edades: string[];
  bgg?: string;
};

const JUEGOS = juegos as Juego[];

const TIPOS = [
  "Euro",
  "Temático (ameritrash)",
  "Wargame",
  "Bazas",
  "Party",
  "Construcción de mazos",
  "Cooperativo",
  "Deducción y roles ocultos",
  "Draft",
  "Losetas y puzzle",
  "Abstracto",
  "Cartas y filler",
  "Roll & write",
  "Carreras",
  "Narrativo",
  "Palabras y literatura",
];

const DUREZAS: Record<"L" | "M" | "P", { label: string; color: string }> = {
  L: { label: "Liviano", color: "#9CCFA8" },
  M: { label: "Medio", color: "#E9C46A" },
  P: { label: "Pesado", color: "#D98282" },
};

const EDADES: Record<string, string> = {
  adolescentes: "Adolescentes",
  adultos: "Jóvenes y adultos",
};

// Para filtrar usamos lo que la comunidad de BGG vota como "Best" o "Recommended".
// Solo si un juego no tiene votación (juegos nacionales, muy nuevos) usamos lo que dice la caja.
const sirvePara = (j: Juego, a: number, b: number) => {
  if (j.recomendado && j.recomendado.length) return j.recomendado.some((n) => n >= a && n <= b);
  if (!j.jugadores) return false;
  const [mn, mx] = j.jugadores;
  return mn <= b && (mx ?? 99) >= a;
};

const RANGOS: { id: string; label: string; test: (j: Juego) => boolean }[] = [
  { id: "1", label: "Solitario", test: (j) => sirvePara(j, 1, 1) },
  { id: "2", label: "2 jugadores", test: (j) => sirvePara(j, 2, 2) },
  { id: "3-4", label: "3 a 4", test: (j) => sirvePara(j, 3, 4) },
  { id: "5-6", label: "5 a 6", test: (j) => sirvePara(j, 5, 6) },
  { id: "7+", label: "7 o más", test: (j) => sirvePara(j, 7, 99) },
];

function rango(ns: number[]) {
  const a = Math.min(...ns);
  const b = Math.max(...ns);
  return a === b ? `${a}` : `${a}–${b}`;
}

type Agrupar = "tipo" | "dureza" | "jugadores" | "edad";

function textoJugadores(j: Juego) {
  if (j.recomendado && j.recomendado.length) {
    const ideal = j.ideal && j.ideal.length ? ` (ideal ${rango(j.ideal)})` : "";
    const caja = j.jugadores ? ` · caja ${j.jugadores[1] === null ? `${j.jugadores[0]}+` : rango([j.jugadores[0], j.jugadores[1]])}` : "";
    return `Recomendado para ${rango(j.recomendado)}${ideal}${caja}`;
  }
  if (!j.jugadores) return "";
  const [a, b] = j.jugadores;
  if (b === null) return `${a} o más jugadores`;
  if (a === b) return `${a} jugador${a > 1 ? "es" : ""}`;
  return `${a}–${b} jugadores`;
}

function toggle(set: Set<string>, v: string) {
  const n = new Set(set);
  if (n.has(v)) n.delete(v);
  else n.add(v);
  return n;
}

function Chip({ activo, onClick, children }: { activo: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activo}
      className="min-h-10 px-4 py-1.5 rounded-full text-[15px] border-[1.5px] transition-colors cursor-pointer"
      style={
        activo
          ? { backgroundColor: "#5B3F9A", borderColor: "#5B3F9A", color: "#FFFAF1" }
          : { backgroundColor: "transparent", borderColor: "#E1D8EF", color: "#2A2140" }
      }
    >
      {children}
    </button>
  );
}

function Fila({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
      <span className="text-sm font-bold sm:w-32 sm:pt-2.5 shrink-0" style={{ color: "#6B5F86" }}>
        {label}
      </span>
      <div className="flex flex-wrap gap-2 flex-1">{children}</div>
    </div>
  );
}

// Posición en el ranking general de BoardGameGeek (0 = sin ranking)
function rankingBGG(j: Juego): number {
  const id = j.bgg?.match(/\/(\d+)/)?.[1];
  return (id && (RANKING as Record<string, number[]>)[id]?.[0]) || 0;
}

const TOP_BGG = 100;

function Tarjeta({ j }: { j: Juego }) {
  const d = j.dureza ? DUREZAS[j.dureza] : null;
  const [fallo, setFallo] = useState(false);
  const id = j.bgg?.match(/\/(\d+)/)?.[1];
  const imagen = j.imagen ?? (id ? (IMAGENES as Record<string, string>)[id] : undefined);
  const meta = [
    textoJugadores(j),
    d ? `${d.label}${j.peso ? ` · peso ${j.peso.toFixed(1)}` : ""}` : "",
    rankingBGG(j) ? `BGG #${rankingBGG(j).toLocaleString("es-AR")}` : "",
  ].filter(Boolean);
  return (
    <article
      className="rounded-lg border flex overflow-hidden"
      style={{ backgroundColor: "#FFFAF1", borderColor: "#E1D8EF" }}
    >
      <div className="w-[132px] shrink-0 flex items-center justify-center p-2" style={{ backgroundColor: "#F3EFFA" }}>
        {imagen && !fallo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imagen}
            alt={`Caja de ${j.nombre}`}
            loading="lazy"
            onError={() => setFallo(true)}
            className="max-w-full max-h-[120px] object-contain rounded-[4px]"
          />
        ) : (
          <Dices size={32} style={{ color: "#B9A9D9" }} aria-hidden />
        )}
      </div>
      <div className="w-2 shrink-0" style={{ backgroundColor: d ? d.color : "#CFC8DA" }} />
      <div className="p-3 min-w-0 flex-1">
      <h4 className="text-base font-bold leading-tight" style={{ color: "#2A2140" }}>
        {j.bgg ? (
          <a href={j.bgg} target="_blank" rel="noopener noreferrer" className="hover:underline">
            {j.nombre}
          </a>
        ) : (
          j.nombre
        )}
      </h4>
      {j.nombreBGG && (
        <p className="text-[13px] mt-0.5" style={{ color: "#6B5F86" }}>
          {j.nombreBGG}
        </p>
      )}
      {meta.length > 0 && (
        <p className="text-[13px] mt-1" style={{ color: "#6B5F86" }}>
          {meta.join(" · ")}
        </p>
      )}
      {j.descripcion && (
        <p className="text-sm leading-snug mt-1.5" style={{ color: "#2A2140" }}>
          {j.descripcion}
        </p>
      )}
      {(j.tipos.length > 0 || j.edades.length > 0) && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {j.tipos.map((t) => (
            <span key={t} className="text-[13px] px-2 py-px rounded-full" style={{ backgroundColor: "#F3EFFA", color: "#2A2140" }}>
              {t}
            </span>
          ))}
          {j.edades.map((e) => (
            <span key={e} className="text-[13px] px-2 py-px rounded-full" style={{ backgroundColor: "#EFE6FB", color: "#5B3F9A" }}>
              {EDADES[e] ?? e}
            </span>
          ))}
        </div>
      )}
      </div>
    </article>
  );
}

export default function CatalogoLudoteca() {
  const [q, setQ] = useState("");
  const [rangos, setRangos] = useState<Set<string>>(new Set());
  const [durezas, setDurezas] = useState<Set<string>>(new Set());
  const [edades, setEdades] = useState<Set<string>>(new Set());
  const [tipos, setTipos] = useState<Set<string>>(new Set());
  const [top, setTop] = useState<number | null>(null);
  const [agrupar, setAgrupar] = useState<Agrupar>("tipo");

  const busqueda = q.trim().toLowerCase();

  const filtrados = useMemo(
    () =>
      JUEGOS.filter((j) => {
        if (busqueda) {
          const texto = `${j.nombre} ${j.nombreBGG ?? ""} ${j.descripcion ?? ""}`.toLowerCase();
          if (!texto.includes(busqueda)) return false;
        }
        if (durezas.size && !(j.dureza && durezas.has(j.dureza))) return false;
        if (tipos.size && !j.tipos.some((t) => tipos.has(t))) return false;
        if (edades.size && !j.edades.some((e) => edades.has(e))) return false;
        if (rangos.size && !RANGOS.some((r) => rangos.has(r.id) && r.test(j))) return false;
        if (top) {
          const r = rankingBGG(j);
          if (!(r > 0 && r <= top)) return false;
        }
        return true;
      }),
    [busqueda, durezas, tipos, edades, rangos, top]
  );

  const grupos = useMemo((): [string, Juego[]][] => {
    if (top) {
      const orden = [...filtrados].sort((x, y) => rankingBGG(x) - rankingBGG(y));
      return [[busqueda ? `Resultados para “${q.trim()}” · Top ${top} BGG` : `Top ${top} de BGG, del 1 al ${top}`, orden]];
    }
    if (busqueda) return [[`Resultados para “${q.trim()}”`, filtrados]];
    let g: [string, Juego[]][];
    if (agrupar === "dureza")
      g = (["L", "M", "P"] as const).map((k) => [DUREZAS[k].label, filtrados.filter((j) => j.dureza === k)]);
    else if (agrupar === "jugadores") g = RANGOS.map((r) => [r.label, filtrados.filter(r.test)]);
    else if (agrupar === "edad")
      g = Object.entries(EDADES).map(([k, l]) => [l, filtrados.filter((j) => j.edades.includes(k))]);
    else g = TIPOS.map((t) => [t, filtrados.filter((j) => j.tipos.includes(t))]);
    return g.filter(([, l]) => l.length > 0);
  }, [agrupar, busqueda, filtrados, q, top]);

  const hayFiltros = q || rangos.size || durezas.size || edades.size || tipos.size || top;
  const limpiar = () => {
    setQ("");
    setRangos(new Set());
    setDurezas(new Set());
    setEdades(new Set());
    setTipos(new Set());
    setTop(null);
  };

  return (
    <div>
      {/* Filtros */}
      <div className="border-b px-[max(5vw,16px)] py-8 mb-10" style={{ backgroundColor: "#FFFAF1", borderColor: "#E1D8EF" }}>
      <div className="max-w-[1240px] mx-auto flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <label className="relative flex-1">
            <span className="sr-only">Buscar un juego</span>
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#8E72C9" }} />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscá por nombre o descripción…"
              className="w-full min-h-11 pl-10 pr-3 rounded-xl border text-base"
              style={{ borderColor: "#E1D8EF", backgroundColor: "#F3EFFA", color: "#2A2140" }}
            />
          </label>
          {hayFiltros ? (
            <button
              type="button"
              onClick={limpiar}
              className="min-h-11 px-5 rounded-[10px] text-sm font-bold border-[1.5px] inline-flex items-center gap-1.5 justify-center cursor-pointer"
              style={{ borderColor: "#E1D8EF", color: "#2A2140" }}
            >
              <X size={16} /> Limpiar filtros
            </button>
          ) : null}
        </div>

        <Fila label="Jugadores">
          {RANGOS.map((r) => (
            <Chip key={r.id} activo={rangos.has(r.id)} onClick={() => setRangos(toggle(rangos, r.id))}>
              {r.label}
            </Chip>
          ))}
        </Fila>
        <Fila label="Dureza">
          {(["L", "M", "P"] as const).map((k) => (
            <Chip key={k} activo={durezas.has(k)} onClick={() => setDurezas(toggle(durezas, k))}>
              {DUREZAS[k].label}
            </Chip>
          ))}
          <Chip activo={top === TOP_BGG} onClick={() => setTop(top === TOP_BGG ? null : TOP_BGG)}>
            Top 100 BGG
          </Chip>
        </Fila>
        <Fila label="Grupo etario">
          {Object.entries(EDADES).map(([k, l]) => (
            <Chip key={k} activo={edades.has(k)} onClick={() => setEdades(toggle(edades, k))}>
              {l}
            </Chip>
          ))}
        </Fila>
        <Fila label="Tipo">
          {TIPOS.map((t) => (
            <Chip key={t} activo={tipos.has(t)} onClick={() => setTipos(toggle(tipos, t))}>
              {t}
            </Chip>
          ))}
        </Fila>
        <Fila label="Agrupar por">
          <select
            value={agrupar}
            onChange={(e) => setAgrupar(e.target.value as Agrupar)}
            className="min-h-11 px-3 rounded-[10px] border-[1.5px] text-base"
            style={{ borderColor: "#E1D8EF", backgroundColor: "#F3EFFA", color: "#2A2140" }}
          >
            <option value="tipo">Tipo</option>
            <option value="dureza">Dureza</option>
            <option value="jugadores">Cantidad de jugadores</option>
            <option value="edad">Grupo etario</option>
          </select>
          <span className="text-sm font-bold self-center" style={{ color: "#6B5F86" }}>
            {filtrados.length} de {JUEGOS.length} juegos
          </span>
        </Fila>
      </div>
      </div>

      {/* Lista */}
      <div className="max-w-[1240px] mx-auto px-[max(5vw,16px)] pb-16">
      {grupos.length === 0 ? (
        <p className="text-lg py-10" style={{ color: "#6B5F86" }}>
          Ningún juego cumple esos filtros.
        </p>
      ) : (
        grupos.map(([titulo, lista]) => (
          <section key={titulo} className="mb-9">
            <h3 className="text-[28px] font-semibold mb-3.5 flex items-baseline gap-2.5 leading-none" style={{ color: "#5B3F9A", fontFamily: "var(--font-playfair), Georgia, serif" }}>
              {titulo}
              <span className="text-[15px] font-bold" style={{ color: "#6B5F86", fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif" }}>
                {lista.length}
              </span>
            </h3>
            <div className="grid gap-2.5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))" }}>
              {[...lista]
                .sort((a, b) => (top ? rankingBGG(a) - rankingBGG(b) : a.nombre.localeCompare(b.nombre, "es")))
                .map((j) => (
                  <Tarjeta key={j.nombre} j={j} />
                ))}
            </div>
          </section>
        ))
      )}
      </div>
    </div>
  );
}
