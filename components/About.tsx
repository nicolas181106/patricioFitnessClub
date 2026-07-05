export default function About() {
  const date = new Date().getFullYear() - 2025;

  return (
    <section id="sobre-nosotros" className="py-24 bg-zinc-950 text-white px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-red-500 font-bold uppercase tracking-widest text-sm font-oswald">Sobre Nosotros</span>
          <h2 className="text-4xl md:text-5xl font-black font-oswald uppercase mt-2 mb-6">
            Nuestra Filosofía de <span className="text-red-500">Entrenamiento</span>
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed mb-6">
            En Patricio Fitness Club creemos que la salud física es el pilar de una vida plena. Nos dedicamos a guiarte en tu viaje de superación personal, proporcionándote las mejores herramientas, entrenadores expertos y una comunidad que te motivará a dar tu 100% cada día.
          </p>
          <p className="text-zinc-400 text-lg leading-relaxed mb-8">
            Sin importar si estás dando tus primeros pasos en el fitness o si buscas perfeccionar tu rendimiento, aquí encontrarás un espacio adaptado para ti.
          </p>
          <div className="grid grid-cols-3 gap-4 border-t border-zinc-800 pt-8">
            <div>
              <h4 className="text-3xl md:text-4xl font-bold font-oswald text-red-500">{date}</h4>
              <p className="text-zinc-400 text-xs md:text-sm">Año de experiencia</p>
            </div>
            <div>
              <h4 className="text-3xl md:text-4xl font-bold font-oswald text-red-500">15+</h4>
              <p className="text-zinc-400 text-xs md:text-sm">Instructores Certificados</p>
            </div>
            <div>
              <h4 className="text-3xl md:text-4xl font-bold font-oswald text-red-500">1000+</h4>
              <p className="text-zinc-400 text-xs md:text-sm">Socios Activos</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pilares */}
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg hover:border-red-500/50 transition-all flex flex-col justify-between h-64">
            <div className="bg-red-500/10 p-3 rounded-full w-fit text-red-500 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.3 16.2L21 21m-5.7-4.8L12 12m0 0L8.7 8.7M12 12L16.2 7.8M12 12L7.8 16.2m0 0L3 21m4.8-4.8L12 12m0 0L15.3 8.7m0 0l2.7-2.7m-8 8L4.3 4.3m3.5 3.5l1.4-1.4m1.4 1.4L15.3 16.2M9.4 9.4L12 12" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold font-oswald uppercase text-white mb-2">Entrenamiento Pro</h3>
              <p className="text-zinc-400 text-sm">Rutinas optimizadas y asesoría profesional en cada repetición.</p>
            </div>
          </div>
          
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg hover:border-red-500/50 transition-all flex flex-col justify-between h-64">
            <div className="bg-red-500/10 p-3 rounded-full w-fit text-red-500 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.65 2.65 0 0021 17.25l-5.83-5.83M11.42 15.17l-3.66-3.66m3.66 3.66l5.83-5.83M7.76 11.51L1.93 5.68A2.65 2.65 0 015.68 1.93l5.83 5.83M7.76 11.51l-3.66-3.66" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold font-oswald uppercase text-white mb-2">Equipos Elite</h3>
              <p className="text-zinc-400 text-sm">Máquinas de última tecnología para tu máximo rendimiento.</p>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg hover:border-red-500/50 transition-all flex flex-col justify-between h-64">
            <div className="bg-red-500/10 p-3 rounded-full w-fit text-red-500 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold font-oswald uppercase text-white mb-2">Comunidad</h3>
              <p className="text-zinc-400 text-sm">Un ambiente familiar y motivador de apoyo mutuo y constancia.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
