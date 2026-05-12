export const SearchView = () => (
  <div className="max-w-7xl mx-auto px-8 py-16">
    <div className="mb-8">
      <h1 className="text-4xl font-extrabold text-primary dark:text-white mb-4 italic">
        Búsqueda Avanzada
      </h1>
      <p className="text-lg text-slate-600 dark:text-slate-400">
        Encuentra el alojamiento perfecto con nuestros filtros avanzados.
      </p>
    </div>

    <div className="glass-card rounded-3xl p-8 border">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Formulario de búsqueda avanzada */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-primary dark:text-white mb-2">
              Universidad
            </label>
            <input
              type="text"
              placeholder="Busca tu universidad..."
              className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary dark:focus:ring-indigo-400 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-primary dark:text-white mb-2">
              Presupuesto Máximo (€/mes)
            </label>
            <input
              type="range"
              min="100"
              max="2000"
              defaultValue="1000"
              className="w-full"
            />
            <div className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              Max: €1000
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-primary dark:text-white mb-2">
              Tipo de Alojamiento
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4" />
                <span className="text-slate-700 dark:text-slate-300">Habitación privada</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4" />
                <span className="text-slate-700 dark:text-slate-300">Apartamento</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4" />
                <span className="text-slate-700 dark:text-slate-300">Residencia</span>
              </label>
            </div>
          </div>
        </div>

        {/* Amenidades */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-primary dark:text-white mb-2">
              Amenidades
            </label>
            <div className="space-y-2">
              {['WiFi', 'Aire acondicionado', 'Cocina', 'Lavadora', 'Parking', 'Jardín'].map((amenity) => (
                <label key={amenity} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4" />
                  <span className="text-slate-700 dark:text-slate-300">{amenity}</span>
                </label>
              ))}
            </div>
          </div>

          <button className="w-full btn-primary rounded-lg">
            Buscar Alojamientos
          </button>
        </div>
      </div>
    </div>
  </div>
);
