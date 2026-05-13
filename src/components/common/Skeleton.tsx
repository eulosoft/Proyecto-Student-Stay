export const Skeleton = ({ className }: { className?: string }) => (
  <div 
    className={`bg-slate-200 animate-pulse rounded-md ${className}`}
    aria-hidden="true"
  />
);