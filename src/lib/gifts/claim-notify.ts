/** WhatsApp de Sebastián para avisar cupones reclamados. */
export const CLAIM_WHATSAPP = "51980731766";

const limaStamp = new Intl.DateTimeFormat("es-PE", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "America/Lima",
});

export interface ClaimNotifyGift {
  title: string;
  kind: string;
  description: readonly string[];
  code: string;
  claimUrl: string;
  redeem?: string;
}

/** Mensaje completo del premio para enviar por WhatsApp al reclamar. */
export function buildClaimWhatsAppMessage(gift: ClaimNotifyGift, claimedAt: string): string {
  const kindLabel =
    gift.kind === "cupon" ? "Cupón" : gift.kind === "experiencia" ? "Experiencia" : "Regalo";
  const detail = gift.description.join(" ");
  const lines = [
    "🎁 *Cupón reclamado — El sapito de oro*",
    "",
    `*Tipo:* ${kindLabel}`,
    `*Premio:* ${gift.title}`,
    `*Detalle:* ${detail}`,
    `*Código:* ${gift.code}`,
    `*Estado:* RECLAMADO`,
    `*Fecha (Lima):* ${limaStamp.format(new Date(claimedAt))}`,
    `*Beneficiaria:* Vivi`,
    `*Enlace:* ${gift.claimUrl}`,
  ];
  if (gift.redeem) lines.push(`*Canje:* ${gift.redeem}`);
  lines.push("", "Queda registrado como reclamado en el calendario. Por favor confirma el canje.");
  return lines.join("\n");
}

export function claimWhatsAppUrl(gift: ClaimNotifyGift, claimedAt: string): string {
  const text = buildClaimWhatsAppMessage(gift, claimedAt);
  return `https://wa.me/${CLAIM_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export function openClaimWhatsApp(gift: ClaimNotifyGift, claimedAt: string): void {
  const url = claimWhatsAppUrl(gift, claimedAt);
  window.open(url, "_blank", "noopener,noreferrer");
}
