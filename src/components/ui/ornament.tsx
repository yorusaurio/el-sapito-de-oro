/** Separador editorial: dos líneas finas y un rombo. */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden>
      <span className="h-px w-12 bg-current opacity-30" />
      <span className="size-1.5 rotate-45 bg-current opacity-60" />
      <span className="h-px w-12 bg-current opacity-30" />
    </div>
  );
}
