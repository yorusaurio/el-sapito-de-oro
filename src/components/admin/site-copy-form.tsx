"use client";

import { useActionState } from "react";
import { saveSiteCopyAction } from "@/app/admin/actions";
import { Field, buttonPrimary, inputClass, textareaClass } from "@/components/admin/admin-shell";
import type { SiteCopy } from "@/content/site";

export function SiteCopyForm({ copy }: { copy: SiteCopy }) {
  const [state, action, pending] = useActionState(saveSiteCopyAction, null);

  return (
    <form action={action} className="space-y-8">
      <Field label="Nombre del proyecto">
        <input name="name" required defaultValue={copy.name} className={inputClass} />
      </Field>

      <section className="space-y-4">
        <h2 className="font-serif text-xl italic">Bienvenida</h2>
        <Field label="Eyebrow">
          <input name="welcome_eyebrow" defaultValue={copy.welcome.eyebrow} className={inputClass} />
        </Field>
        <Field label="Frase">
          <input name="welcome_line" defaultValue={copy.welcome.line} className={inputClass} />
        </Field>
        <Field label="Introducción">
          <textarea name="welcome_intro" defaultValue={copy.welcome.intro} className={textareaClass} rows={4} />
        </Field>
        <Field label="Ritmo">
          <input name="welcome_rhythm" defaultValue={copy.welcome.rhythm} className={inputClass} />
        </Field>
        <Field label="CTA">
          <input name="welcome_cta" defaultValue={copy.welcome.cta} className={inputClass} />
        </Field>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-xl italic">Calendario</h2>
        <Field label="Anticipación">
          <textarea
            name="calendar_anticipation"
            defaultValue={copy.calendar.anticipation}
            className={textareaClass}
            rows={3}
          />
        </Field>
        <Field label="Antes del 1">
          <input name="calendar_before" defaultValue={copy.calendar.before} className={inputClass} />
        </Field>
        <Field label="Cumpleaños">
          <input name="calendar_birthday" defaultValue={copy.calendar.birthday} className={inputClass} />
        </Field>
        <Field label="Después">
          <input name="calendar_after" defaultValue={copy.calendar.after} className={inputClass} />
        </Field>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-xl italic">Puerta privada</h2>
        <Field label="Título">
          <input name="gate_title" defaultValue={copy.gate.title} className={inputClass} />
        </Field>
        <Field label="Cuerpo">
          <textarea name="gate_body" defaultValue={copy.gate.body} className={textareaClass} rows={3} />
        </Field>
      </section>

      {state?.error ? (
        <p className="text-sm text-frambuesa" role="alert">
          {state.error}
        </p>
      ) : null}
      {state?.ok ? <p className="text-sm text-borgona">Textos guardados.</p> : null}

      <button type="submit" disabled={pending} className={buttonPrimary}>
        {pending ? "Guardando…" : "Guardar textos"}
      </button>
    </form>
  );
}
