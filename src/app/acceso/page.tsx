import type { Metadata } from "next";
import { AccessExchange } from "@/components/gate/access-exchange";
import { CoverScreen } from "@/components/ui/cover-screen";

export const metadata: Metadata = { title: "Abriendo tu carta · El sapito de oro" };

/**
 * Destino del enlace privado: /acceso#<token>. El token viaja en el fragmento
 * de la URL, que el navegador nunca envía al servidor (no aparece en logs).
 */
export default function AccessPage() {
  return (
    <CoverScreen>
      <AccessExchange />
    </CoverScreen>
  );
}
