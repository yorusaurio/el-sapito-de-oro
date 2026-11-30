import { AdminShell } from "@/components/admin/admin-shell";
import { AdminSuspense, requireAdminPage } from "@/components/admin/admin-gate";
import { SiteCopyForm } from "@/components/admin/site-copy-form";
import { loadSiteCopy } from "@/lib/data/catalog";

export default function AdminTextosPage() {
  return (
    <AdminSuspense>
      <Textos />
    </AdminSuspense>
  );
}

async function Textos() {
  await requireAdminPage();
  const copy = await loadSiteCopy();

  return (
    <AdminShell title="Textos">
      <p className="mb-8 max-w-2xl text-sm leading-6 text-tinta-suave">
        Bienvenida, mensajes del calendario y puerta privada. Los sobres se editan en Sobres.
      </p>
      <SiteCopyForm copy={copy} />
    </AdminShell>
  );
}
