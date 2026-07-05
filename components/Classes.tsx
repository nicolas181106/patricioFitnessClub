interface ClassItem {
  title: string;
  desc: string;
  icon: string;
}

const CLASSES_DATA: ClassItem[] = [
  { title: "Musculación & Pesas", desc: "Aumenta tu fuerza con equipamiento de peso libre y maquinaria guiada premium.", icon: "💪" },
  { title: "Crossfit & HIIT", desc: "Entrenamientos de alta intensidad funcionales para quemar grasa rápidamente.", icon: "⚡" },
  { title: "Boxeo & Combate", desc: "Aprende técnicas reales de golpeo mientras quemas calorías de forma dinámica.", icon: "🥊" },
  { title: "Spinning & Cardio", desc: "Clases guiadas en bicicleta estática al ritmo de sesiones musicales cargadas de energía.", icon: "🚴" }
];

export default function Classes() {
  return (
    <section id="servicios" className="py-24 bg-black text-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-red-500 font-bold uppercase tracking-widest text-sm font-oswald">Nuestras Clases</span>
          <h2 className="text-4xl md:text-5xl font-black font-oswald uppercase mt-2">Programas de Alto Impacto</h2>
          <p className="text-zinc-400 mt-4 max-w-xl mx-auto font-sans">
            Diseñados para quemar calorías, ganar fuerza muscular y mejorar tu resistencia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CLASSES_DATA.map((item, idx) => (
            <div key={idx} className="group relative bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-600/10">
              <div className="absolute top-0 right-0 bg-red-600/10 text-red-500 font-black p-4 rounded-bl-lg font-oswald text-4xl group-hover:bg-red-600 group-hover:text-white transition-all">
                {item.icon}
              </div>
              <div className="p-8 pt-16">
                <h3 className="text-2xl font-bold font-oswald uppercase tracking-wide mb-3 group-hover:text-red-500 transition-colors">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
                <div className="mt-6 flex items-center text-red-500 font-semibold font-oswald uppercase tracking-wider text-xs">
                  Saber más <span className="ml-2 group-hover:translate-x-2 transition-transform">&rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
