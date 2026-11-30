import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/login-form";
import { AdminSuspense } from "@/components/admin/admin-gate";
import { CoverScreen } from "@/components/ui/cover-screen";
import { WaxSeal } from "@/components/ui/wax-seal";
import { isAdmin } from "@/lib/auth/admin-session";

export default function AdminLoginPage() {
  return (
    <AdminSuspense>
      <Login />
    </AdminSuspense>
  );
}

async function Login() {
  if (await isAdmin()) redirect("/admin");

  return (
    <CoverScreen>
      <WaxSeal className="w-16" />
      <p className="versalitas mt-8 text-marfil/60">Administración</p>
      <h1 className="mt-3 font-serif text-3xl font-medium italic">El sapito de oro</h1>
      <p className="mt-4 max-w-xs text-sm leading-6 text-marfil/70">
        Solo Sebastián. La sesión de Vivi no abre este panel.
      </p>
      <AdminLoginForm />
    </CoverScreen>
  );
}
