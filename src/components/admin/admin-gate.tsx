import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth/admin-session";

export function AdminSuspense({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<AdminFallback />}>{children}</Suspense>;
}

export async function requireAdminPage(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}

function AdminFallback() {
  return (
    <div className="papel flex min-h-dvh items-center justify-center text-sm text-tinta-suave">
      Cargando…
    </div>
  );
}
