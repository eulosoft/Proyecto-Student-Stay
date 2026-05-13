import { ArrowLeft, Users, ShieldCheck } from 'lucide-react'; 
import type { Listing } from '../../types';

interface Props {
  listing: Listing;
  onBack: () => void;
  onReserve: () => void;
}

export const ListingDetails = ({ listing, onBack, onReserve }: Props) => {
  const isFull = listing.currentTenants >= listing.maxCapacity;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Botón Volver */}
      <button 
        onClick={onBack} 
        className="flex items-center gap-2 text-secondary font-bold mb-8 hover:-translate-x-1 transition-transform cursor-pointer"
        aria-label="Volver a la lista de alojamientos"
      >
        <ArrowLeft size={20} /> Volver a los resultados
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Imagen */}
        <div className="rounded-3xl overflow-hidden shadow-2xl h-[500px] bg-slate-100">
          <img 
            src={listing.image} 
            className="w-full h-full object-cover" 
            alt={`Vista de ${listing.title}`} 
          />
        </div>

        {/* Información y Acción */}
        <div className="flex flex-col">
          <span className="bg-tertiary-fixed text-on-tertiary-fixed text-xs font-black px-3 py-1 rounded-full self-start mb-4 uppercase tracking-widest">
            Verificado por UniStay
          </span>
          
          <h1 className="text-4xl font-extrabold text-primary mb-2 italic tracking-tight">
            {listing.title}
          </h1>
          
          <p className="text-2xl font-bold text-secondary mb-6">
            €{listing.price}
            <span className="text-sm text-slate-400 font-medium"> /mes</span>
          </p>
          
          <p className="text-slate-600 leading-relaxed mb-8">
            {listing.description || "Ubicado en el corazón de la ciudad, este espacio ha sido optimizado para estudiantes que buscan un ambiente tranquilo pero conectado."}
          </p>

          {/* Barra de Disponibilidad */}
          <div className="mb-6 p-4 rounded-xl bg-surface-low border border-indigo-100">
            <div className="flex justify-between text-sm font-bold mb-2">
              <span className="text-primary uppercase tracking-tighter">Disponibilidad Actual</span>
              <span className={isFull ? "text-red-500" : "text-secondary"}>
                {listing.currentTenants} de {listing.maxCapacity} plazas
              </span>
            </div>
            <div className="w-full h-3 bg-white rounded-full overflow-hidden border border-indigo-50">
              <div 
                className={`h-full transition-all duration-500 ${isFull ? 'bg-red-400' : 'bg-secondary'}`}
                style={{ width: `${(listing.currentTenants / listing.maxCapacity) * 100}%` }}
              />
            </div>
          </div>

          {/* Cuadros de Info Extra */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 bg-white border border-indigo-50 rounded-xl flex items-center gap-3 shadow-sm">
              <Users className="text-secondary" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Capacidad</p>
                <p className="font-bold text-primary">{listing.maxCapacity} Estudiantes</p>
              </div>
            </div>
            <div className="p-4 bg-white border border-indigo-50 rounded-xl flex items-center gap-3 shadow-sm">
              <ShieldCheck className="text-secondary" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Seguridad</p>
                <p className="font-bold text-primary">Depósito Protegido</p>
              </div>
            </div>
          </div>

          {/* Botón de Reserva */}
          <button 
            onClick={onReserve}
            disabled={isFull}
            className={`w-full font-black py-4 rounded-2xl shadow-xl transition-all transform active:scale-95 uppercase tracking-widest cursor-pointer
              ${isFull 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                : 'bg-primary text-white hover:bg-secondary hover:shadow-secondary/20'}`}
          >
            {isFull ? 'Agotado' : 'Reservar mi lugar'}
          </button>
        </div>
      </div>
    </div>
  );
};