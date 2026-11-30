import { Suspense } from "react";
import { CouponsNav } from "@/components/gifts/coupons-nav";
import { getRecipient } from "@/lib/auth/session";
import { loadDiscoveredGifts } from "@/lib/services/experience";

/** Barra superior de cupones; solo aparece tras el primer hallazgo. */
export function DiscoveredCouponsBar({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <Suspense fallback={<div className="h-[env(safe-area-inset-top)]" aria-hidden />}>
      <DiscoveredCouponsBarInner variant={variant} />
    </Suspense>
  );
}

async function DiscoveredCouponsBarInner({ variant }: { variant: "light" | "dark" }) {
  const recipient = await getRecipient();
  if (!recipient) return <div className="h-[env(safe-area-inset-top)]" aria-hidden />;

  const gifts = await loadDiscoveredGifts(recipient);
  if (gifts.length === 0) return <div className="h-[env(safe-area-inset-top)]" aria-hidden />;

  return (
    <>
      <CouponsNav gifts={gifts} variant={variant} />
      {/* Reserva el alto de la barra fija + safe area del notch */}
      <div className="h-[calc(3.75rem+env(safe-area-inset-top))]" aria-hidden />
    </>
  );
}
