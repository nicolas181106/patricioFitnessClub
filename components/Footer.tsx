export default function Footer() {
  return (
    <footer className="bg-black text-zinc-550 py-12 px-6 md:px-12 border-t border-zinc-900 text-center md:text-left">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-white font-black font-oswald uppercase tracking-widest text-lg">
            Patricio <span className="text-red-500">Fitness Club</span>
          </h3>
          <p className="text-xs mt-2 text-zinc-500 max-w-sm">
            Gimnasio de alto rendimiento. Diseñado para empujarte más allá de tus límites y forjar tu mejor versión física y mental.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <a href="#" className="hover:text-white transition-colors">Inicio</a>
          <a href="#sobre-nosotros" className="hover:text-white transition-colors">Nosotros</a>
          <a href="#servicios" className="hover:text-white transition-colors">Clases</a>
          <a href="#planes" className="hover:text-white transition-colors">Planes</a>
          <a href="#contacto" className="hover:text-white transition-colors">Contacto</a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-zinc-900 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600">
        <p>&copy; {new Date().getFullYear()} Patricio Fitness Club. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
