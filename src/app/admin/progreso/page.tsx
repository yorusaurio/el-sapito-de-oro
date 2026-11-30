import { AdminShell } from "@/components/admin/admin-shell";
import { AdminSuspense, requireAdminPage } from "@/components/admin/admin-gate";
import { loadProgressTimeline } from "@/lib/data/admin";

function lima(iso: string) {
  return new Date(iso).toLocaleString("es-PE", { timeZone: "America/Lima" });
}

export default function AdminProgresoPage() {
  return (
    <AdminSuspense>
      <Progreso />
    </AdminSuspense>
  );
}

async function Progreso() {
  await requireAdminPage();
  const { progress, claims } = await loadProgressTimeline();

  return (
    <AdminShell title="Progreso de Vivi">
      <section>
        <h2 className="font-serif text-xl italic">Sobres abiertos</h2>
        <ul className="mt-4 divide-y divide-niebla border-y border-niebla">
          {progress.length === 0 ? (
            <li className="py-4 text-sm text-tinta-suave">Todavía no hay aperturas.</li>
          ) : (
            progress.map((row) => (
              <li key={row.surpriseId} className="grid gap-1 py-3 sm:grid-cols-[4rem_1fr_auto]">
                <span className="font-serif text-lg text-borgona">{row.day ?? "—"}</span>
                <span>
                  <span className="font-medium">{row.title}</span>
                  <span className="mt-0.5 block text-xs text-tinta-suave">
                    {row.surpriseId} · abierta {row.openCount}×
                  </span>
                </span>
                <time className="text-sm text-tinta-suave" dateTime={row.firstOpenedAt}>
                  {lima(row.firstOpenedAt)}
                </time>
              </li>
            ))
          )}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-xl italic">Reclamaciones de regalos</h2>
        <ul className="mt-4 divide-y divide-niebla border-y border-niebla">
          {claims.length === 0 ? (
            <li className="py-4 text-sm text-tinta-suave">Ninguna reclamación.</li>
          ) : (
            claims.map((row) => (
              <li key={row.giftId} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                <span>
                  <span className="font-medium">{row.title}</span>
                  <span className="ml-2 text-xs text-tinta-suave">
                    {row.giftId} · {row.status}
                  </span>
                </span>
                <time className="text-sm text-tinta-suave" dateTime={row.claimedAt}>
                  {lima(row.claimedAt)}
                </time>
              </li>
            ))
          )}
        </ul>
      </section>
    </AdminShell>
  );
}
