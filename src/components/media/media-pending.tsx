import { Hourglass } from "lucide-react";

/** Se muestra si un archivo todavía no se subió al bucket privado. */
export function MediaPending({ label = "Este recuerdo todavía se está preparando." }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-niebla bg-marfil/60 px-4 py-8 text-sm text-tinta-suave">
      <Hourglass className="size-4" aria-hidden />
      {label}
    </div>
  );
}
