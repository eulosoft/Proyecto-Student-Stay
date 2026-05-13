import { Heart, MapPin, Wifi, Wind, Coffee, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import type { Listing } from '../../types';

export const ListingCard = ({ listing }: { listing: Listing }) => {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <div className="group relative glass-card rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl dark:hover:shadow-secondary/40 border border-white/50 dark:border-slate-700/50">
      {/* Contenedor de Imagen */}
      <div className="relative h-64 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img 
          src={listing.image} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          alt={listing.title} 
        />
        
        {/* Overlay oscuro en hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

        {/* Badge de Tipo */}
        <div className="absolute top-4 left-4 bg-primary/90 dark:bg-secondary/90 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg hover:scale-110 transition-transform duration-200">
          {listing.type === 'room' ? '🛏️ Habitación' : '🏢 Apartamento'}
        </div>

        {/* Price Badge */}
        <div className="absolute top-4 right-4 bg-gradient-to-r from-secondary to-primary text-white font-black px-4 py-2 rounded-full shadow-lg text-xs italic uppercase tracking-tighter transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl">
          €{listing.price}/mes
        </div>

        {/* Distance Badge */}
        <div className="absolute bottom-4 left-4 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md text-primary dark:text-white font-bold px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider border border-white/30 dark:border-slate-700/50 shadow-md transition-all duration-300 group-hover:translate-y-1">
          📍 {listing.distance} caminando
        </div>
      </div>

      {/* Contenido */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start gap-3 mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-primary dark:text-white leading-tight group-hover:text-secondary transition-colors duration-300">
              {listing.title}
            </h3>
          </div>
          
          {/* Botón de favorito mejorado */}
          <button 
            onClick={() => setIsFavorited(!isFavorited)}
            className={`flex-shrink-0 transition-all duration-300 hover:scale-125 active:scale-95 ${
              isFavorited 
                ? 'text-red-500 scale-110' 
                : 'text-slate-300 dark:text-slate-500 hover:text-red-400'
            }`}
            aria-label="Añadir a favoritos"
            title="Añadir a favoritos"
          >
            <Heart 
              size={22} 
              aria-hidden="true" 
              fill={isFavorited ? 'currentColor' : 'none'}
              className="transition-all duration-300"
            />
          </button>
        </div>

        <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400 text-sm mb-4 group-hover:text-secondary transition-colors duration-300">
          <MapPin size={16} className="text-secondary flex-shrink-0" />
          <span className="truncate">{listing.location}</span>
        </div>

        {/* Lógica de Ocupación */}
        <div className="mb-4">
          <div className="flex justify-between text-[11px] font-black uppercase mb-2 tracking-tighter">
            <span className="text-slate-400 dark:text-slate-500">Ocupación</span>
            <span className={`transition-colors duration-300 ${
              listing.currentTenants === listing.maxCapacity 
                ? 'text-red-500 font-black' 
                : 'text-secondary dark:text-indigo-400'
            }`}>
              {listing.currentTenants} / {listing.maxCapacity} 👥
            </span>
          </div>
          
          {/* Barra de progreso mejorada */}
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden shadow-inner">
            <div 
              className={`h-full transition-all duration-700 rounded-full shadow-lg ${
                listing.currentTenants === listing.maxCapacity
                  ? 'bg-gradient-to-r from-red-500 to-red-600'
                  : 'bg-gradient-to-r from-secondary to-indigo-500'
              }`}
              style={{ width: `${(listing.currentTenants / listing.maxCapacity) * 100}%` }}
            />
          </div>
        </div>

        {/* Amenidades y Footer */}
        <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <div className="flex gap-4">
            {listing.amenities.includes('wifi') && (
              <button 
                title="WiFi disponible"
                className="text-slate-400 dark:text-slate-500 hover:text-secondary dark:hover:text-indigo-400 transition-all duration-300 hover:scale-125 hover:-translate-y-1"
              >
                <Wifi size={18} />
              </button>
            )}
            {listing.amenities.includes('ac') && (
              <button 
                title="Aire acondicionado"
                className="text-slate-400 dark:text-slate-500 hover:text-secondary dark:hover:text-indigo-400 transition-all duration-300 hover:scale-125 hover:-translate-y-1"
              >
                <Wind size={18} />
              </button>
            )}
            {listing.amenities.includes('kitchen') && (
              <button 
                title="Cocina equipada"
                className="text-slate-400 dark:text-slate-500 hover:text-secondary dark:hover:text-indigo-400 transition-all duration-300 hover:scale-125 hover:-translate-y-1"
              >
                <Coffee size={18} />
              </button>
            )}
          </div>
          
          <button 
            className="text-secondary dark:text-indigo-400 hover:text-primary dark:hover:text-white group/btn transition-all duration-300 hover:scale-125 active:scale-95 p-1.5 hover:bg-secondary/10 rounded-lg"
            aria-label="Ver detalles"
            title="Ver detalles"
          >
            <ArrowUpRight size={24} strokeWidth={2.5} aria-hidden="true" className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </div>
  );
};