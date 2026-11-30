"use client";

import { useEffect, useState } from "react";

/** QR del cupón generado en el cliente a partir de la URL de canje. */
export function GiftQr({ url, title }: { url: string; title: string }) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void import("qrcode").then(async (QRCode) => {
      const dataUrl = await QRCode.toDataURL(url, {
        errorCorrectionLevel: "M",
        margin: 1,
        width: 240,
        color: { dark: "#35151f", light: "#fffcfa" },
      });
      if (!cancelled) setSrc(dataUrl);
    });
    return () => {
      cancelled = true;
    };
  }, [url]);

  return (
    <figure className="mx-auto flex w-fit flex-col items-center gap-2">
      <div className="rounded-xl bg-papel p-2.5 ring-1 ring-niebla shadow-[0_12px_28px_-20px_rgb(80_1_21/0.55)]">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={`Código QR de ${title}`} width={140} height={140} className="size-[140px]" />
        ) : (
          <div className="size-[140px] animate-pulse rounded-md bg-niebla/50" aria-hidden />
        )}
      </div>
      <figcaption className="max-w-[12rem] text-center text-[11px] leading-4 text-tinta-suave">
        Escanea para abrir este cupón en el teléfono
      </figcaption>
    </figure>
  );
}
