import { Filter, Euro } from 'lucide-react'; // Eliminamos HomeIcon

interface FilterProps {
  maxPrice: number;
  setMaxPrice: (price: number) => void;
  selectedType: string;
  setSelectedType: (type: string) => void;
}

export const FilterBar = ({ maxPrice, setMaxPrice, selectedType, setSelectedType }: FilterProps) => {
  
  // Función manejadora con tipado explícito para evitar que TS se queje
  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMaxPrice(Number(e.target.value));
  };

  return (
    <div className="flex flex-wrap items-center gap-6 p-4 bg-white rounded-xl border border-indigo-50 shadow-sm mb-8">
      <div className="flex items-center gap-2 text-primary font-bold">
        <Filter size={18} aria-hidden="true" />
        <span className="text-sm uppercase tracking-wider italic">Filtros:</span>
      </div>

      {/* Filtro de Precio */}
      <div className="flex items-center gap-3 bg-surface-low px-4 py-2 rounded-lg">
        <Euro size={16} className="text-secondary" aria-hidden="true" />
        <input 
          type="range" 
          min="200" 
          max="1000" 
          step="50"
          value={maxPrice}
          onChange={handlePriceChange} // Usamos la función tipada arriba
          className="accent-secondary cursor-pointer"
          aria-label="Precio máximo por mes"
        />
        <span className="text-sm font-bold text-primary w-20" aria-live="polite">
          Max: €{maxPrice}
        </span>
      </div>

      {/* Filtro de Tipo */}
      <div className="flex gap-2" role="group" aria-label="Tipo de alojamiento">
        {(['all', 'room', 'apartment'] as const).map((type) => (
          <button
            key={type}
            type="button" // Siempre define el tipo para evitar sumit accidental
            onClick={() => setSelectedType(type)}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer ${
              selectedType === type 
              ? 'bg-secondary text-white shadow-md' 
              : 'bg-white text-slate-500 hover:bg-indigo-50 border border-indigo-50'
            }`}
          >
            {type === 'all' ? 'Todos' : type === 'room' ? 'Habitación' : 'Apartamento'}
          </button>
        ))}
      </div>
    </div>
  );
};
