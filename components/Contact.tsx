export default function Contact() {
  return (
    <section id="contacto" className="py-24 bg-zinc-950 text-white px-6 md:px-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <span className="text-red-500 font-bold uppercase tracking-widest text-sm font-oswald">Contacto</span>
          <h2 className="text-4xl md:text-5xl font-black font-oswald uppercase mt-2 mb-6">¿Listo para comenzar?</h2>
          <p className="text-zinc-400 mb-8 max-w-md">
            Escríbenos si tienes dudas sobre nuestras tarifas, horarios de clases o planes corporativos. Estaremos encantados de ayudarte.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-red-600/10 text-red-500 p-3 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold font-oswald uppercase text-sm text-zinc-300">Ubicación</h4>
                <p className="text-zinc-400 text-sm mt-1">Av. Principal Fitness 123, Ciudad</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-red-600/10 text-red-500 p-3 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold font-oswald uppercase text-sm text-zinc-300">Horarios de Apertura</h4>
                <p className="text-zinc-400 text-sm mt-1">Lunes a Viernes: 6:00 AM - 10:00 PM</p>
                <p className="text-zinc-400 text-sm">Sábados y Domingos: 8:00 AM - 6:00 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-red-600/10 text-red-500 p-3 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold font-oswald uppercase text-sm text-zinc-300">Email de Soporte</h4>
                <p className="text-zinc-400 text-sm mt-1">info@patriciofitnessclub.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-2 text-zinc-400">Nombre Completo</label>
                <input type="text" className="w-full bg-zinc-950 border border-zinc-800 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-500 text-white" placeholder="Ej. Juan Pérez" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-2 text-zinc-400">Email</label>
                <input type="email" className="w-full bg-zinc-950 border border-zinc-800 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-500 text-white" placeholder="juan@ejemplo.com" />
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-2 text-zinc-400">Asunto</label>
              <input type="text" className="w-full bg-zinc-950 border border-zinc-800 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-500 text-white" placeholder="Ej. Información de Tarifas" />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-2 text-zinc-400">Mensaje</label>
              <textarea rows={4} className="w-full bg-zinc-950 border border-zinc-800 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-500 text-white resize-none" placeholder="Escribe tu mensaje aquí..."></textarea>
            </div>
            <button type="submit" className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold font-oswald uppercase tracking-wider rounded shadow-lg shadow-red-600/30 transition-all">
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
