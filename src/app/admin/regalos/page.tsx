import { AdminShell } from "@/components/admin/admin-shell";
import { AdminSuspense, requireAdminPage } from "@/components/admin/admin-gate";
import { DeleteGiftButton, GiftClaimControls, GiftEditor } from "@/components/admin/gift-forms";
import { getViviRecipientId } from "@/lib/data/admin";
import { loadGifts } from "@/lib/data/catalog";
import { listGiftClaims } from "@/lib/data/progress";

export default function AdminRegalosPage() {
  return (
    <AdminSuspense>
      <Regalos />
    </AdminSuspense>
  );
}

async function Regalos() {
  await requireAdminPage();
  const [gifts, recipientId] = await Promise.all([loadGifts(), getViviRecipientId()]);
  const claims = await listGiftClaims(recipientId);
  const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

  return (
    <AdminShell title="Regalos">
      <p className="max-w-2xl text-sm leading-6 text-tinta-suave">
        Crea el regalo aquí, vincúlalo a un sobre y genera el QR con{" "}
        <code className="text-borgona">npm run qr</code>.
      </p>

      <div className="mt-8 rounded-2xl border border-niebla bg-white/70 p-5">
        <GiftEditor />
      </div>

      <ul className="mt-10 space-y-6">
        {gifts.map((gift) => {
          const claim = claims.get(gift.id);
          return (
            <li key={gift.id} className="rounded-2xl border border-niebla bg-white/70 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-xl italic">{gift.title}</h2>
                  <p className="mt-1 text-xs text-tinta-suave">
                    {gift.kind} · desde el día {gift.availableFromDay}
                    {gift.placeholder ? " · provisional" : ""}
                  </p>
                  <p className="mt-2 break-all font-mono text-xs text-borgona">
                    {site}/regalo/{gift.code}
                  </p>
                </div>
                <GiftClaimControls giftId={gift.id} status={claim?.status ?? null} />
              </div>
              <div className="mt-6 grid gap-6 border-t border-niebla pt-6 lg:grid-cols-[1fr_auto] lg:items-start">
                <GiftEditor gift={gift} />
                <DeleteGiftButton id={gift.id} />
              </div>
            </li>
          );
        })}
      </ul>
    </AdminShell>
  );
}
