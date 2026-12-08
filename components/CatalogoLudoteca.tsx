"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import juegos from "@/data/ludoteca.json";

type Juego = {
  nombre: string;
  nombreBGG?: string;
  jugadores: [number, number | null] | null;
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
  preadolescentes: "Preadolescentes",
  adolescentes: "Adolescentes",
  adultos: "Jóvenes y adultos",
};

const max = (j: Juego) => (j.jugadores ? j.jugadores[1] ?? 99 : 0);
const min = (j: Juego) => (j.jugadores ? j.jugadores[0] : 0);

const RANGOS: { id: string; label: string; test: (j: Juego) => boolean }[] = [
  { id: "1", label: "Solitario", test: (j) => min(j) === 1 },
  { id: "2", label: "2 jugadores", test: (j) => min(j) > 0 && min(j) <= 2 && max(j) >= 2 },
  { id: "3-4", label: "3 a 4", test: (j) => min(j) > 0 && min(j) <= 4 && max(j) >= 3 },
  { id: "5-6", label: "5 a 6", test: (j) => min(j) > 0 && min(j) <= 6 && max(j) >= 5 },
  { id: "7+", label: "7 o más", test: (j) => max(j) >= 7 },
];

type Agrupar = "tipo" | "dureza" | "jugadores" | "edad";

function textoJugadores(j: Juego) {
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
      className="min-h-10 px-4 py-1.5 rounded-full text-sm font-medium border transition-colors"
      style={
        activo
          ? { backgroundColor: "#5A3E6B", borderColor: "#5A3E6B", color: "#fff" }
          : { backgroundColor: "#fff", borderColor: "#D2D5F4", color: "#343434" }
      }
    >
      {children}
    </button>
  );
}

function Fila({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
      <span className="text-sm font-semibold sm:w-32 sm:pt-2.5 shrink-0" style={{ color: "#B5477A" }}>
        {label}
      </span>
      <div className="flex flex-wrap gap-2 flex-1">{children}</div>
    </div>
  );
}

function Tarjeta({ j }: { j: Juego }) {
  const d = j.dureza ? DUREZAS[j.dureza] : null;
  const meta = [
    textoJugadores(j),
    d ? `${d.label}${j.peso ? ` · peso ${j.peso.toFixed(1)}` : ""}` : "",
  ].filter(Boolean);
  return (
    <article
      className="rounded-xl bg-white p-4 border"
      style={{ borderColor: "#E7E2F3", borderLeft: `6px solid ${d ? d.color : "#D2D5F4"}` }}
    >
      <h4 className="font-[family-name:var(--font-playfair)] text-lg font-bold leading-snug" style={{ color: "#343434" }}>
        {j.bgg ? (
          <a href={j.bgg} target="_blank" rel="noopener noreferrer" className="hover:underline">
            {j.nombre}
          </a>
        ) : (
          j.nombre
        )}
      </h4>
      {j.nombreBGG && (
        <p className="text-xs mt-0.5" style={{ color: "#343434", opacity: 0.55 }}>
          {j.nombreBGG}
        </p>
      )}
      {meta.length > 0 && (
        <p className="text-sm mt-1" style={{ color: "#343434", opacity: 0.7 }}>
          {meta.join(" · ")}
        </p>
      )}
      {j.descripcion && (
        <p className="text-sm leading-relaxed mt-2" style={{ color: "#343434", opacity: 0.85 }}>
          {j.descripcion}
        </p>
      )}
      {(j.tipos.length > 0 || j.edades.length > 0) && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {j.tipos.map((t) => (
            <span key={t} className="text-xs px-2.5 py-0.5 rounded-full" style={{ backgroundColor: "#F6F3ED", color: "#343434" }}>
              {t}
            </span>
          ))}
          {j.edades.map((e) => (
            <span key={e} className="text-xs px-2.5 py-0.5 rounded-full" style={{ backgroundColor: "#D2D5F4", color: "#5A3E6B" }}>
              {EDADES[e] ?? e}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

export default function CatalogoLudoteca() {
  const [q, setQ] = useState("");
  const [rangos, setRangos] = useState<Set<string>>(new Set());
  const [durezas, setDurezas] = useState<Set<string>>(new Set());
  const [edades, setEdades] = useState<Set<string>>(new Set());
  const [tipos, setTipos] = useState<Set<string>>(new Set());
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
        return true;
      }),
    [busqueda, durezas, tipos, edades, rangos]
  );

  const grupos = useMemo((): [string, Juego[]][] => {
    if (busqueda) return [[`Resultados para “${q.trim()}”`, filtrados]];
    let g: [string, Juego[]][];
    if (agrupar === "dureza")
      g = (["L", "M", "P"] as const).map((k) => [DUREZAS[k].label, filtrados.filter((j) => j.dureza === k)]);
    else if (agrupar === "jugadores") g = RANGOS.map((r) => [r.label, filtrados.filter(r.test)]);
    else if (agrupar === "edad")
      g = Object.entries(EDADES).map(([k, l]) => [l, filtrados.filter((j) => j.edades.includes(k))]);
    else g = TIPOS.map((t) => [t, filtrados.filter((j) => j.tipos.includes(t))]);
    return g.filter(([, l]) => l.length > 0);
  }, [agrupar, busqueda, filtrados, q]);

  const hayFiltros = q || rangos.size || durezas.size || edades.size || tipos.size;
  const cuenta = (k: "L" | "M" | "P") => JUEGOS.filter((j) => j.dureza === k).length;

  const limpiar = () => {
    setQ("");
    setRangos(new Set());
    setDurezas(new Set());
    setEdades(new Set());
    setTipos(new Set());
  };

  return (
    <div>
      {/* Estante por dureza */}
      <div className="flex h-14 rounded-xl overflow-hidden mb-10" aria-label="La ludoteca por dureza">
        {(["L", "M", "P"] as const).map((k) => (
          <div
            key={k}
            className="flex items-end px-3 py-2 text-sm font-semibold whitespace-nowrap overflow-hidden"
            style={{ flexGrow: cuenta(k), backgroundColor: DUREZAS[k].color, color: "#343434" }}
          >
            {DUREZAS[k].label} {cuenta(k)}
          </div>
        ))}
      </div>

      {/* Filtros */}
      <div className="rounded-2xl bg-white border p-5 sm:p-6 mb-10 flex flex-col gap-4" style={{ borderColor: "#D2D5F4" }}>
        <div className="flex flex-col sm:flex-row gap-3">
          <label className="relative flex-1">
            <span className="sr-only">Buscar un juego</span>
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#B5477A" }} />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscá por nombre o descripción…"
              className="w-full min-h-11 pl-10 pr-3 rounded-xl border text-base"
              style={{ borderColor: "#D2D5F4", backgroundColor: "#F6F3ED", color: "#343434" }}
            />
          </label>
          {hayFiltros ? (
            <button
              type="button"
              onClick={limpiar}
              className="min-h-11 px-5 rounded-full text-sm font-semibold border-2 inline-flex items-center gap-1.5 justify-center"
              style={{ borderColor: "#B5477A", color: "#B5477A" }}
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
            className="min-h-10 px-3 rounded-xl border text-base"
            style={{ borderColor: "#D2D5F4", color: "#343434" }}
          >
            <option value="tipo">Tipo</option>
            <option value="dureza">Dureza</option>
            <option value="jugadores">Cantidad de jugadores</option>
            <option value="edad">Grupo etario</option>
          </select>
          <span className="text-sm font-semibold self-center" style={{ color: "#343434", opacity: 0.6 }}>
            {filtrados.length} de {JUEGOS.length} juegos
          </span>
        </Fila>
      </div>

      {/* Lista */}
      {grupos.length === 0 ? (
        <p className="text-lg py-10 text-center" style={{ color: "#343434", opacity: 0.6 }}>
          Ningún juego cumple esos filtros.
        </p>
      ) : (
        grupos.map(([titulo, lista]) => (
          <section key={titulo} className="mb-12">
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold mb-5 flex items-baseline gap-3" style={{ color: "#5A3E6B" }}>
              {titulo}
              <span className="text-base font-semibold" style={{ color: "#B5477A", fontFamily: "var(--font-plus-jakarta)" }}>
                {lista.length}
              </span>
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...lista]
                .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"))
                .map((j) => (
                  <Tarjeta key={j.nombre} j={j} />
                ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
