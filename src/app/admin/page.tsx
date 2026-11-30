import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminSuspense, requireAdminPage } from "@/components/admin/admin-gate";
import { loadAdminDashboard } from "@/lib/data/admin";

export default function AdminHomePage() {
  return (
    <AdminSuspense>
      <AdminHome />
    </AdminSuspense>
  );
}

async function AdminHome() {
  await requireAdminPage();
  const data = await loadAdminDashboard();

  const stats = [
    { label: "Sobres abiertos", value: `${data.openedCount} / 29` },
    { label: "Provisionales", value: String(data.placeholderCount) },
    { label: "Regalos reclamados", value: String(data.claimedCount) },
    { label: "Enlaces activos", value: String(data.activeLinks) },
  ];

  return (
    <AdminShell title="Resumen">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <li key={stat.label} className="rounded-xl border border-niebla bg-white/70 p-4">
            <p className="versalitas text-tinta-suave">{stat.label}</p>
            <p className="mt-2 font-serif text-3xl text-borgona">{stat.value}</p>
          </li>
        ))}
      </ul>

      <section className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <div className="flex items-baseline justify-between">
            <h2 className="font-serif text-xl italic">Aperturas recientes</h2>
            <Link href="/admin/progreso" className="text-sm text-borgona underline-offset-4 hover:underline">
              Ver todo
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-niebla border-y border-niebla">
            {data.recentProgress.length === 0 ? (
              <li className="py-4 text-sm text-tinta-suave">Vivi todavía no abrió ningún sobre.</li>
            ) : (
              data.recentProgress.map((row) => (
                <li key={row.surpriseId} className="flex items-baseline justify-between gap-3 py-3 text-sm">
                  <span>
                    <span className="font-medium text-borgona">{row.day ?? "—"}</span> {row.title}
                  </span>
                  <time className="shrink-0 text-tinta-suave" dateTime={row.firstOpenedAt}>
                    {new Date(row.firstOpenedAt).toLocaleString("es-PE", { timeZone: "America/Lima" })}
                  </time>
                </li>
              ))
            )}
          </ul>
        </div>

        <div>
          <div className="flex items-baseline justify-between">
            <h2 className="font-serif text-xl italic">Reclamaciones</h2>
            <Link href="/admin/regalos" className="text-sm text-borgona underline-offset-4 hover:underline">
              Regalos
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-niebla border-y border-niebla">
            {data.recentClaims.length === 0 ? (
              <li className="py-4 text-sm text-tinta-suave">Ningún regalo reclamado todavía.</li>
            ) : (
              data.recentClaims.map((row) => (
                <li key={row.giftId} className="flex items-baseline justify-between gap-3 py-3 text-sm">
                  <span>
                    {row.title} <span className="text-tinta-suave">({row.status})</span>
                  </span>
                  <time className="shrink-0 text-tinta-suave" dateTime={row.claimedAt}>
                    {new Date(row.claimedAt).toLocaleString("es-PE", { timeZone: "America/Lima" })}
                  </time>
                </li>
              ))
            )}
          </ul>
        </div>
      </section>

      <p className="mt-10 text-sm text-tinta-suave">
        Empieza por{" "}
        <Link href="/admin/sobres" className="text-borgona underline-offset-4 hover:underline">
          editar los sobres
        </Link>{" "}
        o{" "}
        <Link href="/admin/acceso" className="text-borgona underline-offset-4 hover:underline">
          gestionar el enlace de Vivi
        </Link>
        .
      </p>
    </AdminShell>
  );
}
