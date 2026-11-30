"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { adminLoginAction } from "@/app/admin/actions";

export function AdminLoginForm() {
  const router = useRouter();
  const [state, action, pending] = useActionState(adminLoginAction, null);

  useEffect(() => {
    if (state?.ok) router.replace("/admin");
  }, [state, router]);

  return (
    <form action={action} className="mt-10 w-full max-w-sm space-y-4">
      <label className="block text-left">
        <span className="versalitas text-marfil/55">Contraseña</span>
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          className="mt-2 w-full rounded-lg border border-marfil/20 bg-noche/40 px-3 py-2.5 text-marfil outline-none focus:border-frambuesa"
        />
      </label>
      {state?.error ? (
        <p className="text-sm text-frambuesa" role="alert">
          {state.error}
        </p>
      ) : null}
      {state?.ok ? (
        <p className="text-sm text-marfil/70" role="status">
          Entrando…
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending || Boolean(state?.ok)}
        className="inline-flex h-12 w-full items-center justify-center rounded-full bg-marfil text-[15px] font-medium text-noche disabled:opacity-60"
      >
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
