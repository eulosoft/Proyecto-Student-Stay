export const SearchView = () => (
  <div className="max-w-7xl mx-auto px-8 py-16 space-y-10">
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] items-end">
      <div>
        <h1 className="text-4xl font-extrabold text-primary dark:text-white mb-4 italic">
          Búsqueda Avanzada
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
          Optimiza tu búsqueda con filtros claros y recomendaciones para encontrar el mejor alojamiento cerca de tu universidad.
        </p>
      </div>
      <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-6 shadow-sm">
        <div className="text-sm uppercase tracking-[0.2em] font-bold text-secondary dark:text-indigo-300 mb-4">
          Consejos rápidos
        </div>
        <ul className="space-y-3 text-slate-700 dark:text-slate-300">
          <li>• Ajusta tu presupuesto para ver resultados más relevantes.</li>
          <li>• Usa amenidades clave como WiFi y cocina equipada.</li>
          <li>• Filtra por tipo de alojamiento para ahorrar tiempo.</li>
        </ul>
      </div>
    </div>

    <div className="glass-card rounded-3xl p-8 border shadow-xl border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-950/90 backdrop-blur-sm">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
        {/* Formulario de búsqueda avanzada */}
        <div className="space-y-8">
          <div className="space-y-3">
            <label className="block text-sm font-bold text-primary dark:text-white">
              Universidad
            </label>
            <input
              type="text"
              placeholder="Busca tu universidad..."
              className="w-full px-5 py-4 rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary dark:focus:ring-indigo-400 outline-none transition-all"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <label className="text-sm font-bold text-primary dark:text-white">
                Presupuesto Máximo
              </label>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                €1,000 / mes
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="2000"
              defaultValue="1000"
              className="w-full accent-secondary"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-bold text-primary dark:text-white">
              Tipo de Alojamiento
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {['Habitación privada', 'Apartamento', 'Residencia', 'Loft'].map((option) => (
                <label
                  key={option}
                  className="flex items-center gap-3 rounded-3xl border border-slate-200 dark:border-slate-700 p-4 cursor-pointer hover:border-secondary dark:hover:border-indigo-400 transition-all"
                >
                  <input type="checkbox" className="w-4 h-4 text-secondary accent-secondary" />
                  <span className="text-slate-700 dark:text-slate-300">{option}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Panel de resultados */}
        <div className="space-y-6 rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-6">
          <div className="rounded-3xl bg-white dark:bg-slate-900 p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-secondary dark:text-indigo-300 uppercase tracking-[0.2em]">
                Resultados sugeridos
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">12 opciones</span>
            </div>
            <div className="space-y-4">
              {[
                { title: 'Habitación privada en centro', info: 'Chamberí · €420/mes' },
                { title: 'Estudio cerca de la universidad', info: 'Eixample · €380/mes' },
              ].map((item) => (
                <div key={item.title} className="rounded-3xl bg-slate-100 dark:bg-slate-900 p-4">
                  <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.info}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-primary dark:text-white mb-3">
              Amenidades
            </label>
            <div className="flex flex-wrap gap-3">
              {['WiFi', 'Cocina equipada', 'Aire acondicionado', 'Lavadora', 'Parking'].map((amenity) => (
                <span key={amenity} className="px-4 py-2 rounded-full border border-slate-300 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900">
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          <button className="w-full rounded-3xl bg-gradient-to-r from-secondary to-primary px-6 py-4 text-white font-bold shadow-lg hover:opacity-95 transition-all duration-300">
            Buscar Alojamientos
          </button>

          <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 text-sm text-slate-600 dark:text-slate-400">
            Consejo: Guarda tu búsqueda como favorita para recibir alertas con nuevas opciones similares.
          </div>
        </div>
      </div>
    </div>
  </div>
);
