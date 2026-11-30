import Link from "next/link";
import { adminLogoutAction } from "@/app/admin/actions";

const NAV = [
  { href: "/admin", label: "Resumen" },
  { href: "/admin/sobres", label: "Sobres" },
  { href: "/admin/regalos", label: "Regalos" },
  { href: "/admin/progreso", label: "Progreso" },
  { href: "/admin/acceso", label: "Acceso" },
  { href: "/admin/textos", label: "Textos" },
] as const;

export function AdminShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="papel min-h-dvh text-tinta">
      <header className="border-b border-niebla bg-papel/90">
        <div className="seguro-x mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 py-4">
          <div>
            <p className="versalitas text-tinta-suave">El sapito de oro</p>
            <h1 className="font-serif text-2xl font-medium italic">{title}</h1>
          </div>
          <form action={adminLogoutAction}>
            <button
              type="submit"
              className="text-sm text-tinta-suave underline decoration-niebla underline-offset-4 hover:text-borgona"
            >
              Cerrar sesión
            </button>
          </form>
        </div>
        <nav className="seguro-x mx-auto max-w-5xl overflow-x-auto pb-3" aria-label="Administración">
          <ul className="flex gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex rounded-full px-3 py-1.5 text-sm text-tinta-suave transition hover:bg-white hover:text-borgona"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className="seguro-x seguro-abajo mx-auto max-w-5xl py-8">{children}</main>
    </div>
  );
}

export function Field({
  label,
  name,
  children,
  hint,
}: {
  label: string;
  name?: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="versalitas text-tinta-suave">{label}</span>
      <div className="mt-2">{children}</div>
      {hint ? <p className="mt-1.5 text-xs text-tinta-suave">{hint}</p> : null}
      {name ? <span className="sr-only">{name}</span> : null}
    </label>
  );
}

export const inputClass =
  "w-full rounded-lg border border-niebla bg-white px-3 py-2.5 text-[15px] text-tinta outline-none focus:border-frambuesa";
export const textareaClass = `${inputClass} min-h-28 font-mono text-sm leading-relaxed`;
export const buttonPrimary =
  "inline-flex h-11 items-center justify-center rounded-full bg-vino px-6 text-sm font-medium text-marfil transition hover:bg-borgona";
export const buttonSecondary =
  "inline-flex h-11 items-center justify-center rounded-full border border-niebla bg-white px-6 text-sm font-medium text-tinta transition hover:border-frambuesa";
