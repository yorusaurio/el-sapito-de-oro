import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminSuspense, requireAdminPage } from "@/components/admin/admin-gate";
import { TYPE_LABELS } from "@/lib/admin/surprise-form";
import { getViviRecipientId } from "@/lib/data/admin";
import { loadSurprises } from "@/lib/data/catalog";
import { listOpenedSurpriseIds } from "@/lib/data/progress";

export default function AdminSobresPage() {
  return (
    <AdminSuspense>
      <Sobres />
    </AdminSuspense>
  );
}

async function Sobres() {
  await requireAdminPage();
  const [surprises, recipientId] = await Promise.all([loadSurprises(), getViviRecipientId()]);
  const opened = await listOpenedSurpriseIds(recipientId);

  return (
    <AdminShell title="Sobres">
      <p className="max-w-2xl text-sm leading-6 text-tinta-suave">
        Elige un día para editarlo con formularios (carta, fotos, video…). No hace falta tocar JSON.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {surprises.map((surprise) => {
          const discovered = opened.has(surprise.id);
          return (
            <li key={surprise.id}>
              <Link
                href={`/admin/sobres/${surprise.day}`}
                className="block rounded-2xl border border-niebla bg-white/70 p-4 transition hover:-translate-y-0.5 hover:border-frambuesa/40"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-serif text-3xl text-borgona">{surprise.day}</span>
                  <span className="rounded-full bg-papel px-2.5 py-1 text-[11px] tracking-wide text-tinta-suave uppercase">
                    {TYPE_LABELS[surprise.type]}
                  </span>
                </div>
                <p className="mt-3 truncate font-medium">{surprise.title}</p>
                <p className="mt-2 flex flex-wrap gap-2 text-xs text-tinta-suave">
                  {surprise.placeholder ? (
                    <span className="rounded-full bg-niebla/70 px-2 py-0.5">Provisional</span>
                  ) : (
                    <span className="rounded-full bg-frambuesa/10 px-2 py-0.5 text-borgona">Listo</span>
                  )}
                  {discovered ? (
                    <span className="rounded-full bg-borgona/10 px-2 py-0.5 text-borgona">Abierta por Vivi</span>
                  ) : (
                    <span className="rounded-full bg-papel px-2 py-0.5">Sin abrir</span>
                  )}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </AdminShell>
  );
}
