import { type University } from '../../types';
import { BookOpen } from 'lucide-react';

export const UniversityCard = ({ uni }: { uni: University }) => (
  <div className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:-translate-y-3 shadow-md hover:shadow-2xl dark:hover:shadow-secondary/30">
    <img 
      src={uni.image} 
      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
      alt={uni.name} 
    />
    {/* Overlay mejorado con dark mode */}
    <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent dark:from-slate-950/95 dark:via-slate-950/50 dark:to-transparent group-hover:via-primary/60 dark:group-hover:via-slate-950/70 transition-all duration-300" />
    
    {/* Shine effect en hover */}
    <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:translate-x-full transition-transform duration-700" />
    
    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
      <div className="flex items-center gap-2 mb-3">
        <BookOpen size={14} className="text-tertiary-fixed" />
        <span className="bg-tertiary-fixed/80 backdrop-blur-md text-on-tertiary-fixed text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-md">
          {uni.availableCount} Disponibles
        </span>
      </div>
      <h3 className="text-2xl font-black group-hover:text-tertiary-fixed transition-colors duration-300">{uni.name}</h3>
    </div>
  </div>
);