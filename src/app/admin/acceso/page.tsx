import { AdminShell } from "@/components/admin/admin-shell";
import { AdminSuspense, requireAdminPage } from "@/components/admin/admin-gate";
import { CreateAccessLinkForm, RevokeAccessForm } from "@/components/admin/access-forms";
import { loadAccessLinks } from "@/lib/data/admin";

function lima(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("es-PE", { timeZone: "America/Lima" });
}

export default function AdminAccesoPage() {
  return (
    <AdminSuspense>
      <Acceso />
    </AdminSuspense>
  );
}

async function Acceso() {
  await requireAdminPage();
  const links = await loadAccessLinks();

  return (
    <AdminShell title="Acceso de Vivi">
      <div className="grid gap-6 lg:grid-cols-2">
        <CreateAccessLinkForm />
        <RevokeAccessForm />
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-xl italic">Enlaces emitidos</h2>
        <ul className="mt-4 divide-y divide-niebla border-y border-niebla">
          {links.length === 0 ? (
            <li className="py-4 text-sm text-tinta-suave">Todavía no hay enlaces.</li>
          ) : (
            links.map((link) => (
              <li key={link.id} className="py-3 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-medium">
                    {link.label || "Sin etiqueta"}
                    {link.revokedAt ? (
                      <span className="ml-2 text-xs text-frambuesa">revocado</span>
                    ) : (
                      <span className="ml-2 text-xs text-borgona">activo</span>
                    )}
                  </span>
                  <span className="text-tinta-suave">usado {link.useCount}×</span>
                </div>
                <p className="mt-1 text-xs text-tinta-suave">
                  creado {lima(link.createdAt)} · último uso {lima(link.lastUsedAt)}
                </p>
              </li>
            ))
          )}
        </ul>
      </section>
    </AdminShell>
  );
}
