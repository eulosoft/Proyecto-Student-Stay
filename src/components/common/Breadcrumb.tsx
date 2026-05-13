import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  active?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate: (href: string) => void;
}

export const Breadcrumb = ({ items, onNavigate }: BreadcrumbProps) => {
  return (
    <nav className="sticky top-20 z-40 flex items-center gap-2 px-4 sm:px-8 py-4 max-w-7xl mx-auto w-full bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300 shadow-sm mt-2">
      {/* Home Icon */}
      <button
        onClick={() => onNavigate('home')}
        className="relative flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-secondary dark:hover:text-indigo-400 transition-colors duration-300 font-medium text-sm"
        aria-label="Ir a inicio"
      >
        <Home size={16} />
        <span className="hidden sm:inline">Inicio</span>
      </button>

      {/* Breadcrumb Items */}
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <ChevronRight size={16} className="text-slate-400 dark:text-slate-600" />
          
          {item.href && !item.active ? (
            <button
              onClick={() => onNavigate(item.href!)}
              className="relative text-slate-600 dark:text-slate-400 hover:text-secondary dark:hover:text-indigo-400 transition-colors duration-300 font-medium text-sm group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
            </button>
          ) : (
            <span className={`text-sm font-medium ${
              item.active
                ? 'text-secondary dark:text-indigo-400'
                : 'text-slate-600 dark:text-slate-400'
            }`}>
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
};
