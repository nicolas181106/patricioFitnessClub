interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  notIncluded?: string[];
  buttonText: string;
  popular?: boolean;
}

const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Pase Diario",
    price: "4€",
    period: "/día",
    description: "Ideal para entrenamientos ocasionales o viajeros.",
    features: [
      "Acceso a la sala de musculación",
      "Acceso a vestidores y duchas"
    ],
    notIncluded: [
      "Clases grupales no incluidas",
      "Entrenador personal"
    ],
    buttonText: "Comprar Pase"
  },
  {
    name: "Plan Mensual",
    price: "30€",
    period: "/mes",
    description: "Acceso total a todas nuestras instalaciones y entrenamientos.",
    features: [
      "Acceso a musculación y cardio",
      "Clases grupales ilimitadas",
      "Plan inicial de entrenamiento",
      "Acceso a duchas y vestidores"
    ],
    buttonText: "Unirse Ahora",
    popular: true
  },
  {
    name: "Plan VIP Anual",
    price: "$350",
    period: "/año",
    description: "Compromiso total de un año con ventajas premium.",
    features: [
      "Acceso ilimitado musculación + clases",
      "2 sesiones mensuales con entrenador",
      "Asesoría nutricional inicial",
      "Camiseta exclusiva del Club de regalo"
    ],
    buttonText: "Suscribirse VIP"
  }
];

export default function Pricing() {
  return (
    <section id="planes" className="py-24 bg-zinc-950 text-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-red-500 font-bold uppercase tracking-widest text-sm font-oswald">Planes de Suscripción</span>
          <h2 className="text-4xl md:text-5xl font-black font-oswald uppercase mt-2">Membresías Flexibles</h2>
          <p className="text-zinc-400 mt-4 max-w-xl mx-auto font-sans">
            Elige la suscripción que mejor se adapte a tus objetivos. Sin tarifas de cancelación ocultas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
          {PRICING_PLANS.map((plan, idx) => (
            <div
              key={idx}
              className={`bg-zinc-900 border rounded-2xl p-8 flex flex-col justify-between hover:border-zinc-700 transition-all relative ${
                plan.popular
                  ? "border-2 border-red-600 transform lg:-translate-y-4 shadow-xl shadow-red-600/5 hover:shadow-red-600/10"
                  : "border-zinc-800"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-1/2 bg-red-600 text-white font-bold font-oswald uppercase tracking-widest text-xs py-1 px-4 rounded-full">
                  Más Popular
                </div>
              )}
              <div>
                <h3 className={`text-xl font-bold font-oswald uppercase ${plan.popular ? "text-red-500" : "text-zinc-300"}`}>
                  {plan.name}
                </h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-5xl font-black font-oswald">{plan.price}</span>
                  <span className="text-zinc-500 ml-1 text-sm">{plan.period}</span>
                </div>
                <p className="text-zinc-400 text-sm mt-4">{plan.description}</p>
                
                <ul className="mt-8 space-y-3 text-sm text-zinc-300">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center">
                      <span className="text-red-500 mr-2">&#10003;</span> {feature}
                    </li>
                  ))}
                  {plan.notIncluded && plan.notIncluded.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center text-zinc-650">
                      <span className="mr-2">&#10007;</span> {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                className={`mt-8 w-full py-3 font-bold rounded-lg font-oswald uppercase tracking-wider transition-all ${
                  plan.popular
                    ? "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30"
                    : "bg-zinc-850 hover:bg-zinc-800 text-white"
                }`}
              >
                <a href="#contacto">
                  {plan.buttonText}
                </a>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
