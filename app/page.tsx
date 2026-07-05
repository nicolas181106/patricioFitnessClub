import Nav from "@/components/Nav";
import Image from "next/image";
import About from "@/components/About";
import Classes from "@/components/Classes";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <header>
        <Nav/>

        <section className="relative h-screen w-full flex flex-col items-center justify-center text-center px-4">
          <Image
            src="/hero.webp"
            alt="Background"
            fill
            priority
            className="object-cover fadeIn"
          />

          <div className="absolute inset-0 bg-black/75"></div>
          
          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <h1 className="text-white text-5xl md:text-8xl font-black font-oswald uppercase tracking-wider fadeInWithMove">
              Patricio <span className="text-red-500">Fitness Club</span>
            </h1>
            
            <p className="text-zinc-300 text-lg md:text-2xl mt-6 max-w-2xl font-sans fadeInWithMove leading-relaxed">
              Entrena al límite, supera tus metas y transforma tu cuerpo en el mejor ambiente de entrenamiento de la ciudad.
            </p>
            
            <div className="mt-10 flex flex-wrap justify-center gap-4 fadeInWithMove">
              <a href="#planes" className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded transition-all transform hover:scale-105 shadow-lg shadow-red-600/50 text-sm md:text-base uppercase tracking-wider font-oswald">
                Comienza Hoy
              </a>
              <a href="#servicios" className="bg-transparent hover:bg-white/10 text-white border border-white font-bold py-4 px-8 rounded transition-all transform hover:scale-105 text-sm md:text-base uppercase tracking-wider font-oswald">
                Nuestras Clases
              </a>
            </div>
          </div>
        </section>
      </header>

      <main>
        <About />
        <Classes />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
