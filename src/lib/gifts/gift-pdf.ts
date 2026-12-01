import type { GiftView } from "@/domain/views";

type AvailableGift = Extract<GiftView, { available: true }>;

const TERMS = [
  "Este cupón es personal e intransferible. Está emitido a nombre de Vivi como parte de El sapito de oro (calendario privado de Adviento 2026).",
  "Vale por un (1) pack de gomitas Starburst Original de 7.2 oz, o el equivalente que Sebastián confirme al momento del canje si hubiera cambio de presentación por stock.",
  "El cupón es de un solo uso. Una vez reclamado en la plataforma, queda invalidado para un segundo canje.",
  "Para canjearlo, la titular debe presentar este PDF o la pantalla del cupón a Sebastián. El código QR y el código alfanumérico identifican la misma emisión.",
  "Vigencia: del 1 al 29 de diciembre de 2026 (hora de Lima), salvo acuerdo distinto al momento del canje.",
  "El canje está sujeto a disponibilidad razonable del producto. Si no hubiera stock inmediato, Sebastián coordinará la entrega en un plazo acordado de común acuerdo.",
  "No es canjeable por dinero en efectivo ni por otros productos distintos a los aquí descritos, salvo acuerdo expreso.",
  "Cualquier intento de duplicación, alteración o uso fraudulento anula el cupón de forma inmediata.",
  "Al reclamar, se registra la fecha y hora del canje digital. Ese registro constituye constancia de emisión y de uso.",
  "Consultas sobre este cupón: únicamente con Sebastián, emisor de El sapito de oro.",
] as const;

function kindLabel(kind: AvailableGift["kind"]): string {
  return kind === "cupon" ? "Cupón de canje" : kind === "experiencia" ? "Experiencia" : "Regalo";
}

function safeFilename(title: string): string {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase()
    .slice(0, 48);
}

/** Genera y descarga un PDF profesional del cupón. */
export async function downloadGiftPdf(gift: AvailableGift, note?: string): Promise<void> {
  const [{ jsPDF }, QRCode] = await Promise.all([import("jspdf"), import("qrcode")]);
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 48;
  const contentW = pageW - margin * 2;
  let y = margin;

  const ink = "#35151f";
  const berry = "#910f2d";
  const soft = "#826d74";
  const line = "#e8dfe0";

  // Header band
  doc.setFillColor(80, 1, 21);
  doc.rect(0, 0, pageW, 92, "F");
  doc.setFillColor(182, 35, 71);
  doc.rect(0, 92, pageW, 4, "F");

  doc.setTextColor(255, 249, 245);
  doc.setFont("times", "italic");
  doc.setFontSize(22);
  doc.text("El sapito de oro", margin, 42);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setCharSpace(1.4);
  doc.text("CUPÓN OFICIAL DE CANJE · EDICIÓN PRIVADA 2026", margin, 64);
  doc.setCharSpace(0);

  y = 128;
  doc.setTextColor(berry);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setCharSpace(1.2);
  doc.text(kindLabel(gift.kind).toUpperCase(), margin, y);
  doc.setCharSpace(0);

  y += 28;
  doc.setTextColor(ink);
  doc.setFont("times", "bold");
  doc.setFontSize(26);
  const titleLines = doc.splitTextToSize(gift.title, contentW - 150);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 30 + 8;

  doc.setFont("times", "normal");
  doc.setFontSize(12);
  doc.setTextColor(ink);
  for (const paragraph of gift.description) {
    const lines = doc.splitTextToSize(paragraph, contentW - 150);
    doc.text(lines, margin, y);
    y += lines.length * 16 + 8;
  }

  if (note) {
    doc.setFont("times", "italic");
    doc.setTextColor(berry);
    const noteLines = doc.splitTextToSize(note, contentW - 150);
    doc.text(noteLines, margin, y);
    y += noteLines.length * 16 + 10;
  }

  // QR
  const qrDataUrl = await QRCode.toDataURL(gift.claimUrl, {
    errorCorrectionLevel: "M",
    margin: 1,
    width: 280,
    color: { dark: "#35151f", light: "#fffcfa" },
  });
  doc.addImage(qrDataUrl, "PNG", pageW - margin - 118, 118, 118, 118);

  // Meta box
  y = Math.max(y, 260);
  doc.setDrawColor(line);
  doc.setLineWidth(0.8);
  doc.roundedRect(margin, y, contentW, 78, 6, 6, "S");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(soft);
  doc.text("CÓDIGO DE EMISIÓN", margin + 14, y + 22);
  doc.text("ESTADO", margin + 200, y + 22);
  doc.text("VIGENCIA", margin + 320, y + 22);
  doc.setFont("courier", "bold");
  doc.setFontSize(11);
  doc.setTextColor(ink);
  doc.text(gift.code, margin + 14, y + 42);
  doc.setFont("helvetica", "bold");
  doc.text(gift.claim ? "RECLAMADO" : "EMITIDO", margin + 200, y + 42);
  doc.setFont("helvetica", "normal");
  doc.text("1 — 29 dic. 2026", margin + 320, y + 42);
  doc.setFontSize(8);
  doc.setTextColor(soft);
  doc.text(gift.claimUrl, margin + 14, y + 62);

  y += 104;
  doc.setDrawColor(berry);
  doc.setLineWidth(1);
  doc.line(margin, y, pageW - margin, y);
  y += 24;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(berry);
  doc.text("TÉRMINOS Y CONDICIONES", margin, y);
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(ink);
  TERMS.forEach((term, index) => {
    const block = doc.splitTextToSize(`${index + 1}. ${term}`, contentW);
    if (y + block.length * 11 > doc.internal.pageSize.getHeight() - 72) {
      doc.addPage();
      y = margin;
    }
    doc.text(block, margin, y);
    y += block.length * 11 + 7;
  });

  y += 10;
  if (y > doc.internal.pageSize.getHeight() - 90) {
    doc.addPage();
    y = margin;
  }

  doc.setFont("times", "italic");
  doc.setFontSize(11);
  doc.setTextColor(berry);
  doc.text("Emitido con cariño por Sebastián · El sapito de oro", margin, y);
  y += 18;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(soft);
  doc.text(
    `Documento generado el ${new Date().toLocaleString("es-PE", { timeZone: "America/Lima" })} (hora de Lima). Conservar para el canje.`,
    margin,
    y,
  );

  if (gift.redeem) {
    y += 28;
    doc.setFont("times", "italic");
    doc.setFontSize(10);
    doc.setTextColor(ink);
    doc.text(doc.splitTextToSize(gift.redeem, contentW), margin, y);
  }

  doc.save(`cupon-${safeFilename(gift.title) || gift.id}.pdf`);
}
