import { useState } from 'react';
import { Search, School, Calendar, Wallet, Navigation } from 'lucide-react';
import { SearchField } from '../common/SearchField';

const universities = [
  'Madrid Central',
  'Barcelona Campus',
  'Valencia Tech',
  'Sevilla Heritage',
  'Bilbao Innovation',
  'Salamanca Classic'
];

export const Hero = () => {
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 2000);
  };

  return (
    <header className="relative pt-32 pb-20 px-4 sm:px-8 overflow-hidden bg-gradient-to-br from-surface-low via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-primary/20 transition-colors duration-300">
      {/* Animated background shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 dark:bg-secondary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl" style={{ animation: 'float 4s ease-in-out infinite' }} />

      <div className="relative z-10 max-w-7xl mx-auto text-center mb-12">
        <div className="inline-block mb-6 px-4 py-2 rounded-full bg-secondary/10 dark:bg-secondary/20 border border-secondary/30 dark:border-secondary/40 backdrop-blur-md">
          <span className="text-sm font-bold text-secondary dark:text-indigo-300 uppercase tracking-widest">
            ✨ Bienvenido a UniStay
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-primary dark:text-white max-w-4xl mx-auto mb-6 leading-tight italic tracking-tight">
          Encuentra tu lugar ideal
          <br />
          <span className="bg-gradient-to-r from-secondary to-primary dark:from-indigo-400 dark:to-blue-500 bg-clip-text text-transparent">
            cerca del campus
          </span>
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Viviendas diseñadas para el éxito académico. Comunidades verificadas y seguras.
        </p>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="bg-white dark:bg-slate-950 backdrop-blur-xl rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl dark:shadow-secondary/20 hover:shadow-3xl dark:hover:shadow-secondary/40 transition-all duration-300 overflow-hidden">
          <form onSubmit={(e) => { e.preventDefault(); handleSearch(); }} className="p-6 sm:p-8">
            {/* Search Title */}
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Busca tu alojamiento ideal</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Completa los filtros para encontrar opciones que se adapten a ti</p>
            </div>

            {/* Search Fields Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden mb-6">
              <SearchField 
                label="Universidad" 
                placeholder="¿Dónde estudias?" 
                icon={<School size={20} />}
                required
                options={universities}
              />
              <SearchField 
                label="Inicio" 
                placeholder="Ej: Enero 2026" 
                icon={<Calendar size={20} />}
                type="date"
              />
              <SearchField 
                label="Presupuesto" 
                placeholder="Máximo mensual" 
                icon={<Wallet size={20} />}
                type="number"
              />
              <SearchField 
                label="Distancia" 
                placeholder="Máx. caminando" 
                icon={<Navigation size={20} />}
                isLast
                options={['5 minutos', '10 minutos', '15 minutos', '20+ minutos']}
              />
            </div>

            {/* Search Button and Info */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary"></span>
                Todos los campos son opcionales. Usa los que necesites para refinar tu búsqueda.
              </p>
              <button
                type="submit"
                disabled={isSearching}
                className="w-full sm:w-auto bg-gradient-to-r from-secondary to-purple-600 hover:from-secondary/90 hover:to-purple-700 disabled:from-slate-400 disabled:to-slate-500 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 disabled:hover:scale-100 transition-all duration-300 flex items-center justify-center gap-2 group whitespace-nowrap"
              >
                {isSearching ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>Buscando...</span>
                  </>
                ) : (
                  <>
                    <Search size={18} className="group-hover:rotate-90 transition-transform duration-500" />
                    <span>Buscar Alojamiento</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </header>
  );
};