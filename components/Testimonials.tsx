interface Testimonial {
  name: string;
  role: string;
  quote: string;
  stars: number;
}

const TESTIMONIALS_DATA: Testimonial[] = [
  { name: "Nicolás G.", role: "Socio por 2 años", quote: "Excelente lugar para entrenar. El ambiente de comunidad es súper motivador y los equipos son de primera clase. Los entrenadores realmente se preocupan por tus metas.", stars: 5 },
  { name: "Sofía M.", role: "Socia por 8 meses", quote: "Las clases de HIIT y Boxeo son de otro nivel. Intensas pero extremadamente divertidas. He visto cambios en mi resistencia y peso en muy poco tiempo.", stars: 5 },
  { name: "Carlos T.", role: "Socio por 1.5 años", quote: "Patricio Fitness Club me ha ayudado a recuperar mi disciplina. El área de peso libre es espectacular, nunca hay que esperar por las máquinas.", stars: 5 }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-black text-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-red-500 font-bold uppercase tracking-widest text-sm font-oswald">Comunidad</span>
          <h2 className="text-4xl md:text-5xl font-black font-oswald uppercase mt-2">Historias de Éxito</h2>
          <p className="text-zinc-400 mt-4 max-w-xl mx-auto font-sans">
            Descubre cómo nuestros socios han transformado sus vidas y superado sus propios límites.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t, idx) => (
            <div key={idx} className="bg-zinc-900 border border-zinc-800 p-8 rounded-xl relative hover:border-red-500/30 transition-all flex flex-col justify-between">
              <span className="absolute top-6 right-8 text-6xl text-red-500/10 font-serif leading-none">“</span>
              <div>
                <div className="flex text-red-500 mb-4 gap-1">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <span key={i}>&#9733;</span>
                  ))}
                </div>
                <p className="text-zinc-300 italic mb-6 text-sm md:text-base leading-relaxed">
                  "{t.quote}"
                </p>
              </div>
              <div className="flex items-center gap-3 border-t border-zinc-800/80 pt-4">
                <div className="bg-red-650 rounded-full h-10 w-10 flex items-center justify-center font-bold text-white font-oswald text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{t.name}</h4>
                  <p className="text-zinc-550 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
