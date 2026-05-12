import { Users, MessageSquare, Heart, Trophy } from 'lucide-react';

export const CommunityView = () => (
  <div className="max-w-7xl mx-auto px-8 py-16">
    <div className="mb-12">
      <h1 className="text-4xl font-extrabold text-primary dark:text-white mb-4 italic">
        Nuestra Comunidad
      </h1>
      <p className="text-lg text-slate-600 dark:text-slate-400">
        Conecta con miles de estudiantes y forma amistades duraderas.
      </p>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
      {[
        { icon: Users, label: 'Estudiantes', value: '15,000+' },
        { icon: MessageSquare, label: 'Conversaciones', value: '50,000+' },
        { icon: Heart, label: 'Conexiones', value: '25,000+' },
        { icon: Trophy, label: 'Eventos', value: '500+' },
      ].map((stat) => (
        <div
          key={stat.label}
          className="group glass-card rounded-3xl p-8 border text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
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

    {/* Featured Communities */}
    <div>
      <h2 className="text-3xl font-extrabold text-primary dark:text-white mb-8 italic">
        Comunidades Destacadas
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {['Madrid Universitaria', 'Barcelona Students', 'Valencia Connect'].map((community) => (
          <div
            key={community}
            className="group glass-card rounded-3xl p-6 border hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
          >
            <div className="bg-gradient-to-br from-secondary/20 to-primary/20 dark:from-secondary/30 dark:to-primary/30 rounded-2xl h-40 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
              <Users size={48} className="text-secondary dark:text-indigo-400" />
            </div>
            <h3 className="text-xl font-black text-primary dark:text-white mb-2 group-hover:text-secondary dark:group-hover:text-indigo-400 transition-colors duration-300">
              {community}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
              Únete a {Math.floor(Math.random() * 5000 + 1000)} estudiantes en esta comunidad activa.
            </p>
            <button className="w-full py-2 rounded-lg bg-secondary/10 dark:bg-secondary/20 text-secondary dark:text-indigo-400 font-bold hover:bg-secondary/20 dark:hover:bg-secondary/30 transition-all duration-300">
              Explorar
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
);
