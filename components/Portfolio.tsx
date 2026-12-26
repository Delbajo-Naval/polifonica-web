import Galeria from "@/components/Galeria";
import EnLosMedios from "@/components/EnLosMedios";

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-20 sm:py-28"
      style={{ background: 'linear-gradient(135deg, #D2D5F4 0%, #F6F3ED 55%, #F0E6D3 100%)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="font-semibold text-sm uppercase tracking-widest mb-3" style={{ color: '#B5477A' }}>
            Portfolio
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold" style={{ color: '#343434' }}>
            Lo que hicimos y lo que se dice de nosotros
          </h2>
        </div>
        <Galeria />
        <div className="mt-20">
          <EnLosMedios />
        </div>
      </div>
    </section>
  );
}
