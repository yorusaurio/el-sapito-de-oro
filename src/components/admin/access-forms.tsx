"use client";

import { useActionState } from "react";
import { createAccessLinkAction, revokeAccessAction } from "@/app/admin/actions";
import { Field, buttonPrimary, buttonSecondary, inputClass } from "@/components/admin/admin-shell";

export function CreateAccessLinkForm() {
  const [state, action, pending] = useActionState(createAccessLinkAction, null);

  return (
    <form action={action} className="space-y-4 rounded-xl border border-niebla bg-white/70 p-5">
      <h2 className="font-serif text-xl italic">Crear enlace privado</h2>
      <Field label="Etiqueta" hint="Opcional, p. ej. iPhone de Vivi.">
        <input name="label" className={inputClass} />
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="renew" />
        Renovar: revocar enlaces y sesiones anteriores
      </label>
      <button type="submit" disabled={pending} className={buttonPrimary}>
        {pending ? "Creando…" : "Generar enlace"}
      </button>
      {state?.error ? (
        <p className="text-sm text-frambuesa" role="alert">
          {state.error}
        </p>
      ) : null}
      {state?.url ? (
        <div className="rounded-lg bg-papel p-3">
          <p className="text-xs text-tinta-suave">Guárdalo ahora: no se vuelve a mostrar.</p>
          <p className="mt-2 break-all font-mono text-sm text-borgona">{state.url}</p>
        </div>
      ) : null}
    </form>
  );
}

export function RevokeAccessForm() {
  return (
    <form action={revokeAccessAction} className="rounded-xl border border-niebla bg-white/70 p-5">
      <h2 className="font-serif text-xl italic">Revocar todo el acceso</h2>
      <p className="mt-2 text-sm text-tinta-suave">
        Cierra todos los enlaces y sesiones de Vivi. Necesitará un enlace nuevo.
      </p>
      <button type="submit" className={`${buttonSecondary} mt-4`}>
        Revocar acceso
      </button>
    </form>
  );
}
