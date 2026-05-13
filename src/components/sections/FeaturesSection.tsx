import { Shield, Users, Zap, MapPin, DollarSign, HeartHandshake } from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const FeaturesSection = () => {
  const features: Feature[] = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Seguridad Verificada',
      description: 'Todas las viviendas y propietarios están verificados con documentación completa.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Comunidad Activa',
      description: 'Conecta con miles de estudiantes y forma amistades duraderas.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Proceso Rápido',
      description: 'Encuentra y reserva tu alojamiento ideal en menos de 10 minutos.'
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Ubicación Perfecta',
      description: 'Viviendas cercanas a tus facultades y zonas de estudio.'
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: 'Precios Justos',
      description: 'Sin comisiones ocultas. Transparencia total en cada transacción.'
    },
    {
      icon: <HeartHandshake className="w-8 h-8" />,
      title: 'Soporte 24/7',
      description: 'Nuestro equipo está siempre disponible para ayudarte en cualquier momento.'
    }
  ];

  return (
    <section className="py-20 px-8 bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary dark:text-white mb-4 italic tracking-tight">
            ¿Por qué elegir <span className="text-secondary">UniStay</span>?
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Diseñado por estudiantes, para estudiantes. Todas las características que necesitas en una sola plataforma.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg dark:hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Fondo gradiente animado en hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-secondary/5 to-primary/5 dark:from-secondary/10 dark:to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                {/* Icono con fondo coloreado */}
                <div className="inline-flex p-3 rounded-xl bg-secondary/10 dark:bg-secondary/20 text-secondary group-hover:scale-110 group-hover:bg-secondary/20 dark:group-hover:bg-secondary/30 transition-all duration-300 mb-4">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-bold text-primary dark:text-white mb-3 group-hover:text-secondary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Línea de accent en bottom en hover */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-secondary to-primary rounded-full group-hover:w-12 transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
