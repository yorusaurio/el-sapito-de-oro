/** Silueta lineal de un Volkswagen Escarabajo: el "sapito" de la broma. */
export function BeetleMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinejoin="round"
      strokeLinecap="round"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <path d="M4 30 L4 27 C4 24.5 6 22.8 9 22.2 C11.5 14 18.5 8.5 28 8.5 C37 8.5 43 12.5 46.5 19 C52.5 19.6 57.5 21.6 59.5 25 L60 30 L55.5 30 A7.5 7.5 0 0 0 40.5 30 L23.5 30 A7.5 7.5 0 0 0 8.5 30 Z" />
      <path d="M17.5 20 C19.5 15 23.5 12 29 11.8 L29.5 20 Z" />
      <path d="M32.5 11.8 C37.5 12.2 41 14.8 43.5 20 L33 20 Z" />
      <circle cx="16" cy="30" r="5" />
      <circle cx="48" cy="30" r="5" />
    </svg>
  );
}
