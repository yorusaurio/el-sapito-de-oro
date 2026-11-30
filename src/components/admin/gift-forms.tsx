"use client";

import { useActionState } from "react";
import { deleteGiftAction, saveGiftAction, updateClaimAction } from "@/app/admin/actions";
import {
  Field,
  buttonPrimary,
  buttonSecondary,
  inputClass,
  textareaClass,
} from "@/components/admin/admin-shell";
import type { Gift } from "@/content/types";

export function GiftEditor({ gift }: { gift?: Gift }) {
  const [state, action, pending] = useActionState(saveGiftAction, null);
  const creating = !gift;

  return (
    <form action={action} className="space-y-4">
      <h2 className="font-serif text-xl italic">{creating ? "Nuevo regalo" : "Editar regalo"}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Id interno" hint={creating ? "Ej: cena-en-casa. No lo cambies después." : "No se puede cambiar."}>
          <input
            name="id"
            required
            defaultValue={gift?.id ?? ""}
            readOnly={!creating}
            className={inputClass}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            placeholder="cena-en-casa"
          />
        </Field>
        <Field label="Tipo">
          <select name="kind" defaultValue={gift?.kind ?? "regalo"} className={inputClass}>
            <option value="cupon">Cupón / cita</option>
            <option value="regalo">Regalo físico</option>
            <option value="experiencia">Experiencia</option>
          </select>
        </Field>
      </div>
      <Field label="Título que verá Vivi">
        <input name="title" required defaultValue={gift?.title ?? ""} className={inputClass} />
      </Field>
      <Field label="Descripción" hint="Un párrafo por línea.">
        <textarea
          name="description"
          defaultValue={gift?.description.join("\n") ?? ""}
          className={textareaClass}
          rows={4}
        />
      </Field>
      <Field label="Cómo canjearlo">
        <input
          name="redeem"
          defaultValue={gift?.redeem ?? ""}
          className={inputClass}
          placeholder="Muéstrale esta pantalla a Sebastián."
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Código del QR" hint="Vacío = se genera solo.">
          <input name="code" defaultValue={gift?.code ?? ""} className={inputClass} />
        </Field>
        <Field label="Disponible desde el día">
          <input
            type="number"
            name="availableFromDay"
            min={1}
            max={29}
            defaultValue={gift?.availableFromDay ?? 1}
            className={inputClass}
          />
        </Field>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="placeholder" defaultChecked={Boolean(gift?.placeholder ?? true)} />
        Todavía es provisional
      </label>
      {state?.error ? (
        <p className="text-sm text-frambuesa" role="alert">
          {state.error}
        </p>
      ) : null}
      {state?.problems ? (
        <ul className="list-disc pl-5 text-sm text-frambuesa">
          {state.problems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      ) : null}
      {state?.ok ? <p className="text-sm text-borgona">Guardado.</p> : null}
      <button type="submit" disabled={pending} className={buttonPrimary}>
        {pending ? "Guardando…" : creating ? "Crear regalo" : "Guardar cambios"}
      </button>
    </form>
  );
}

export function GiftClaimControls({
  giftId,
  status,
}: {
  giftId: string;
  status: string | null;
}) {
  if (!status) return <span className="text-xs text-tinta-suave">Sin reclamar</span>;
  return (
    <form action={updateClaimAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="giftId" value={giftId} />
      <select name="status" defaultValue={status} className="rounded-lg border border-niebla px-2 py-1.5 text-xs">
        <option value="claimed">Reclamado</option>
        <option value="redeemed">Canjeado</option>
        <option value="cancelled">Anulado</option>
      </select>
      <button type="submit" className="text-xs text-borgona underline-offset-2 hover:underline">
        Actualizar
      </button>
    </form>
  );
}

export function DeleteGiftButton({ id }: { id: string }) {
  return (
    <form
      action={deleteGiftAction}
      onSubmit={(event) => {
        if (!confirm("¿Eliminar este regalo?")) event.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className={buttonSecondary}>
        Eliminar
      </button>
    </form>
  );
}
