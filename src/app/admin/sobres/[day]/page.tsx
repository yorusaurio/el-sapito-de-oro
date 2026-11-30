import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminSuspense, requireAdminPage } from "@/components/admin/admin-gate";
import { SurpriseEditor } from "@/components/admin/surprise-editor";
import { parseCalendarDay } from "@/domain/calendar";
import { getSurpriseForDay, loadGifts } from "@/lib/data/catalog";

export default function AdminSobreDayPage(props: PageProps<"/admin/sobres/[day]">) {
  return (
    <AdminSuspense>
      <SobreDay params={props.params} />
    </AdminSuspense>
  );
}

async function SobreDay({ params }: Pick<PageProps<"/admin/sobres/[day]">, "params">) {
  await requireAdminPage();
  const { day: segment } = await params;
  const day = parseCalendarDay(segment);
  if (day === null) notFound();
  const [surprise, gifts] = await Promise.all([getSurpriseForDay(day), loadGifts()]);
  if (!surprise) notFound();

  return (
    <AdminShell title={`Sobre ${day}`}>
      <p className="mb-6">
        <Link href="/admin/sobres" className="text-sm text-borgona underline-offset-4 hover:underline">
          ← Todos los sobres
        </Link>
      </p>
      <SurpriseEditor surprise={surprise} gifts={gifts} />
    </AdminShell>
  );
}
