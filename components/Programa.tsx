import { Shield, Puzzle, Lightbulb, Users, Target, MessageCircle, CalendarDays, UsersRound, Dices, GraduationCap, Building2 } from "lucide-react";

const habilidades = [
  { Icon: Shield, label: "Pensamiento estratégico" },
  { Icon: Puzzle, label: "Toma de decisiones" },
  { Icon: Lightbulb, label: "Resolución de problemas" },
  { Icon: Users, label: "Socialización real" },
  { Icon: Target, label: "Tolerancia a la frustración" },
  { Icon: MessageCircle, label: "Comunicación y escucha" },
];

const comoFunciona = [
  { Icon: CalendarDays, texto: "Encuentros presenciales de 2 a 3 horas" },
  { Icon: UsersRound, texto: "Grupos por franja etaria: adolescentes de 13 a 17 años y adultos" },
  { Icon: Dices, texto: "Curaduría especializada de juegos de mesa modernos" },
  { Icon: GraduationCap, texto: "Mediación pedagógica activa — no juego libre" },
  { Icon: Building2, texto: "Implementable en una o múltiples sedes" },
];

export default function Programa() {
  return (
    <section id="programa" className="py-20 sm:py-28" style={{ background: 'linear-gradient(135deg, #D2D5F4 0%, #F6F3ED 55%, #F0E6D3 100%)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="font-semibold text-sm uppercase tracking-widest mb-3" style={{ color: '#B5477A' }}>
            El club
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold mb-4" style={{ color: '#343434' }}>
            Club de juegos de mesa
          </h2>
          <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: '#343434', opacity: 0.7 }}>
            Un espacio de encuentro para adolescentes y adultos. Un trayecto a través de partidas
            de juegos de mesa modernos de complejidad progresiva, con curaduría especializada
            y mediación pedagógica activa.
          </p>
        </div>

        {/* Franjas etarias */}
        <div className="grid sm:grid-cols-2 gap-6 mb-12 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-7 border text-center" style={{ borderColor: '#D2D5F4' }}>
            <p className="font-semibold text-sm uppercase tracking-widest mb-2" style={{ color: '#B5477A' }}>Adolescentes</p>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-3" style={{ color: '#343434' }}>13 a 17 años</h3>
            <p className="leading-relaxed" style={{ color: '#343434', opacity: 0.75 }}>
              El corazón de Polifónica: encuentros presenciales semanales de 2 a 3 horas.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-7 border text-center" style={{ borderColor: '#D2D5F4' }}>
            <p className="font-semibold text-sm uppercase tracking-widest mb-2" style={{ color: '#B5477A' }}>Adultos</p>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-3" style={{ color: '#343434' }}>Desde los 19 años</h3>
            <p className="leading-relaxed" style={{ color: '#343434', opacity: 0.75 }}>
              Encuentros para jugar, pensar estrategias y conocer gente en comunidad, con la misma curaduría y mediación.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Details card */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border" style={{ borderColor: '#D2D5F4' }}>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-6" style={{ color: '#343434' }}>
              Cómo funciona
            </h3>
            <ul className="space-y-4">
              {comoFunciona.map(({ Icon, texto }) => (
                <li key={texto} className="flex items-start gap-3">
                  <Icon size={20} className="shrink-0 mt-0.5" style={{ color: '#B5477A' }} />
                  <p className="leading-relaxed" style={{ color: '#343434', opacity: 0.8 }}>{texto}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Skills grid */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-6" style={{ color: '#343434' }}>
              Qué desarrolla
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {habilidades.map(({ Icon, label }) => (
                <div
                  key={label}
                  className="bg-white rounded-xl p-4 border flex items-center gap-3 hover:opacity-80 transition-opacity"
                  style={{ borderColor: '#D2D5F4' }}
                >
                  <Icon size={20} className="shrink-0" style={{ color: '#B5477A' }} />
                  <span className="text-sm font-medium leading-tight" style={{ color: '#343434' }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
