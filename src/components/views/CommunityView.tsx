import { Users, MessageSquare, Heart, Trophy } from 'lucide-react';

const communityCards = [
  {
    title: 'Madrid Universitaria',
    description: 'Conecta con estudiantes de todas las facultades en Madrid Centro.',
    members: '5,904 estudiantes',
    color: 'from-secondary/20 to-primary/20',
  },
  {
    title: 'Barcelona Students',
    description: 'Encuentra eventos, grupos de estudio y alojamiento compartido.',
    members: '3,360 estudiantes',
    color: 'from-primary/20 to-secondary/20',
  },
  {
    title: 'Valencia Connect',
    description: 'Vive la experiencia universitaria con actividades culturales y sociales.',
    members: '2,697 estudiantes',
    color: 'from-secondary/20 to-primary/20',
  },
];

export const CommunityView = () => (
  <div className="max-w-7xl mx-auto px-8 py-16 space-y-16">
    <div className="grid gap-8 lg:grid-cols-[1.5fr_0.9fr] items-center">
      <div>
        <h1 className="text-5xl font-extrabold text-primary dark:text-white mb-4 italic leading-tight">
          Tu comunidad universitaria te espera
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
          Únete a grupos locales, descubre eventos para estudiantes y haz que tu búsqueda de alojamiento sea más fácil con el apoyo de otros universitarios.
        </p>
      </div>
      <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-8 shadow-lg">
        <div className="text-sm uppercase tracking-[0.24em] font-bold text-secondary dark:text-indigo-300 mb-4">
          Comunidad destacada
        </div>
        <div className="space-y-4 text-slate-700 dark:text-slate-300">
          <p className="font-semibold text-slate-900 dark:text-white">Madrid Universitaria</p>
          <p>Charlas semanales, grupos de intercambio de libros y rutas de bienvenida a la ciudad.</p>
          <div className="rounded-3xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-700">
            <p className="text-sm text-slate-500 dark:text-slate-400">Miembros activos</p>
            <p className="text-2xl font-black text-primary dark:text-white">5,904</p>
          </div>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {[
        { icon: Users, label: 'Estudiantes', value: '15,000+' },
        { icon: MessageSquare, label: 'Conversaciones', value: '50,000+' },
        { icon: Heart, label: 'Conexiones', value: '25,000+' },
        { icon: Trophy, label: 'Eventos', value: '500+' },
      ].map((stat) => (
        <div
          key={stat.label}
          className="group rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-8 text-center shadow-sm hover:shadow-xl transition-all duration-300"
        >
          <div className="inline-flex p-3 rounded-xl bg-secondary/10 dark:bg-secondary/20 text-secondary mb-4 group-hover:scale-110 transition-transform duration-300">
            <stat.icon size={24} />
          </div>
          <div className="text-3xl font-black text-primary dark:text-white mb-2">
            {stat.value}
          </div>
          <div className="text-slate-600 dark:text-slate-400 font-semibold">
            {stat.label}
          </div>
        </div>
      ))}
    </div>

    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-primary dark:text-white mb-2 italic">
            Comunidades destacadas
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Selecciona el grupo que más se adapta a tu estilo y empieza a participar desde hoy.
          </p>
        </div>
        <button className="rounded-full bg-secondary px-6 py-3 text-white font-bold shadow-lg hover:bg-indigo-500 transition-all duration-300">
          Crear comunidad
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {communityCards.map((community) => (
          <div
            key={community.title}
            className="group rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-6 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div className={`rounded-3xl h-40 mb-6 bg-gradient-to-br ${community.color} flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}>
              <Users size={48} className="text-secondary dark:text-indigo-400" />
            </div>
            <h3 className="text-2xl font-black text-primary dark:text-white mb-3">
              {community.title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              {community.description}
            </p>
            <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400 mb-6">
              <span>{community.members}</span>
              <span>Activo ahora</span>
            </div>
            <button className="w-full rounded-3xl bg-secondary px-5 py-3 text-white font-semibold hover:bg-indigo-500 transition-all duration-300">
              Explorar
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
);
