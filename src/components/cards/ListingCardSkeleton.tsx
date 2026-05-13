import { Skeleton } from '../common/Skeleton';

export const ListingCardSkeleton = () => (
  <div className="bg-white rounded-2xl overflow-hidden border border-indigo-50 shadow-sm flex flex-col h-full">
    {/* Imagen Skeleton */}
    <Skeleton className="h-64 w-full rounded-none" />
    
    <div className="p-5 flex-1 flex flex-col space-y-4">
      <div className="flex justify-between items-start">
        {/* Título */}
        <Skeleton className="h-6 w-3/4" />
        {/* Icono Favorito */}
        <Skeleton className="h-6 w-6 rounded-full" />
      </div>

      {/* Ubicación */}
      <Skeleton className="h-4 w-1/2" />

      {/* Barra de Ocupación */}
      <div className="space-y-2">
        <div className="flex justify-between">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-3 w-20" />
        </div>
        <Skeleton className="h-2 w-full rounded-full" />
      </div>

      {/* Footer de la tarjeta */}
      <div className="mt-auto pt-4 border-t border-indigo-50 flex justify-between">
        <div className="flex gap-2">
          <Skeleton className="h-5 w-5 rounded-md" />
          <Skeleton className="h-5 w-5 rounded-md" />
        </div>
        <Skeleton className="h-6 w-6 rounded-full" />
      </div>
    </div>
  </div>
);