"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { saveSurpriseAction, uploadMediaAction } from "@/app/admin/actions";
import {
  Field,
  buttonPrimary,
  buttonSecondary,
  inputClass,
  textareaClass,
} from "@/components/admin/admin-shell";
import type {
  FinaleContent,
  Gift,
  ImageAsset,
  LetterContent,
  MemoryContent,
  PhotoContent,
  SongContent,
  Surprise,
  SurpriseType,
  VideoContent,
  AudioContent,
} from "@/content/types";
import { TYPE_LABELS } from "@/lib/admin/surprise-form";

const EDITABLE_TYPES: SurpriseType[] = [
  "carta",
  "foto",
  "video",
  "audio",
  "cancion",
  "recuerdo",
  "cupon",
  "regalo",
  "experiencia",
];

type PhotoDraft = ImageAsset;
type ChapterDraft =
  | { kind: "mensaje"; text: string }
  | { kind: "carta"; greeting: string; paragraphs: string; closing: string; signature: string }
  | { kind: "regalo"; giftId: string };

function emptyPhoto(): PhotoDraft {
  return { path: "", alt: "", width: 1600, height: 1200, caption: "" };
}

function letterFrom(content: unknown): LetterContent {
  const c = (content ?? {}) as LetterContent;
  return {
    greeting: c.greeting ?? "",
    paragraphs: c.paragraphs ?? [],
    closing: c.closing ?? "",
    signature: c.signature ?? "",
  };
}

function photosFrom(content: unknown): PhotoDraft[] {
  const c = (content ?? {}) as PhotoContent;
  return (c.photos ?? []).map((photo) => ({
    path: photo.path,
    alt: photo.alt,
    width: photo.width,
    height: photo.height,
    caption: photo.caption ?? "",
  }));
}

function chaptersFrom(content: unknown): ChapterDraft[] {
  const c = (content ?? {}) as FinaleContent;
  return (c.chapters ?? []).map((chapter): ChapterDraft => {
    if (chapter.kind === "mensaje") return { kind: "mensaje", text: chapter.text };
    if (chapter.kind === "regalo") return { kind: "regalo", giftId: chapter.giftId };
    if (chapter.kind === "carta") {
      return {
        kind: "carta",
        greeting: chapter.greeting ?? "",
        paragraphs: (chapter.paragraphs ?? []).join("\n\n"),
        closing: chapter.closing ?? "",
        signature: chapter.signature ?? "",
      };
    }
    return { kind: "mensaje", text: "Capítulo: edítalo como mensaje o carta." };
  });
}

export function SurpriseEditor({
  surprise,
  gifts,
}: {
  surprise: Surprise;
  gifts: readonly Gift[];
}) {
  const [type, setType] = useState<SurpriseType>(surprise.type);
  const [photos, setPhotos] = useState<PhotoDraft[]>(() => {
    if (surprise.type === "foto") return photosFrom(surprise.content).concat();
    if (surprise.type === "recuerdo") {
      const memory = surprise.content as MemoryContent;
      return (memory.photos ?? []).map((photo) => ({
        path: photo.path,
        alt: photo.alt,
        width: photo.width,
        height: photo.height,
        caption: photo.caption ?? "",
      }));
    }
    return [emptyPhoto()];
  });
  const [chapters, setChapters] = useState<ChapterDraft[]>(() =>
    surprise.type === "final" ? chaptersFrom(surprise.content) : [{ kind: "mensaje", text: "" }],
  );
  const [lastUploadPath, setLastUploadPath] = useState<string | null>(null);
  const [state, action, pending] = useActionState(saveSurpriseAction, null);
  const [upload, uploadAction, uploading] = useActionState(uploadMediaAction, null);

  const letter = useMemo(
    () => (surprise.type === "carta" ? letterFrom(surprise.content) : letterFrom({})),
    [surprise],
  );
  const video =
    surprise.type === "video" ? (surprise.content as VideoContent) : ({ video: { path: "" } } as VideoContent);
  const audio =
    surprise.type === "audio" ? (surprise.content as AudioContent) : ({ audio: { path: "" } } as AudioContent);
  const song =
    surprise.type === "cancion"
      ? (surprise.content as SongContent)
      : ({ title: "", artist: "" } as SongContent);
  const memory =
    surprise.type === "recuerdo"
      ? (surprise.content as MemoryContent)
      : ({ paragraphs: [] } as MemoryContent);
  const giftContent =
    surprise.type === "cupon" || surprise.type === "regalo" || surprise.type === "experiencia"
      ? surprise.content
      : { giftId: gifts[0]?.id ?? "" };
  const attachedGift = (surprise.extras ?? []).find((block) => block.kind === "regalo");
  const finale = surprise.type === "final" ? (surprise.content as FinaleContent) : { chapters: [] };
  const canAttachGift =
    type !== "cupon" && type !== "regalo" && type !== "experiencia" && type !== "final";

  const typeOptions = surprise.day === 29 ? (["final"] as SurpriseType[]) : EDITABLE_TYPES;

  useEffect(() => {
    if (!upload?.path || upload.path === lastUploadPath) return;
    setLastUploadPath(upload.path);
    void navigator.clipboard?.writeText(upload.path);
  }, [upload?.path, lastUploadPath]);

  return (
    <div className="space-y-8">
      <MediaUpload
        day={surprise.day}
        action={uploadAction}
        pending={uploading}
        error={upload?.error}
        path={upload?.path}
      />

      <form action={action} className="space-y-6 rounded-2xl border border-niebla bg-white/70 p-5 sm:p-6">
        <input type="hidden" name="day" value={surprise.day} />

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="versalitas text-tinta-suave">Día {surprise.day}</p>
            <h2 className="font-serif text-2xl italic text-borgona">{TYPE_LABELS[type]}</h2>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="placeholder" defaultChecked={Boolean(surprise.placeholder)} />
            Todavía es provisional
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Tipo de sobre">
            <select
              name="type"
              className={inputClass}
              value={type}
              onChange={(event) => setType(event.target.value as SurpriseType)}
              disabled={surprise.day === 29}
            >
              {typeOptions.map((value) => (
                <option key={value} value={value}>
                  {TYPE_LABELS[value]}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Pista en la tarjeta" hint="Solo se ve cuando el día ya está abierto.">
            <input name="hint" defaultValue={surprise.hint ?? ""} className={inputClass} placeholder="Una frase breve" />
          </Field>
        </div>

        <Field label="Título">
          <input name="title" required defaultValue={surprise.title} className={inputClass} />
        </Field>
        <Field label="Subtítulo (opcional)">
          <input name="subtitle" defaultValue={surprise.subtitle ?? ""} className={inputClass} />
        </Field>

        {type === "carta" ? <LetterFields prefix="carta" initial={letter} /> : null}

        {type === "foto" ? (
          <PhotoListFields
            prefix="photo"
            photos={photos}
            setPhotos={setPhotos}
            captionDefault={
              surprise.type === "foto" ? ((surprise.content as PhotoContent).caption ?? "") : ""
            }
            suggestPath={lastUploadPath}
          />
        ) : null}

        {type === "video" ? (
          <>
            <Field label="Ruta del video" hint="Sube el archivo arriba y pega la ruta aquí.">
              <input
                name="video_path"
                required
                defaultValue={video.video.path}
                className={inputClass}
                placeholder="dia-03/video.mp4"
              />
            </Field>
            <Field label="Portada (opcional)">
              <input name="video_poster" defaultValue={video.video.poster?.path ?? ""} className={inputClass} />
            </Field>
            <Field label="Proporción">
              <select
                name="video_ratio"
                className={inputClass}
                defaultValue={
                  video.video.aspectRatio && video.video.aspectRatio < 1 ? "9/16" : video.video.aspectRatio ? "16/9" : ""
                }
              >
                <option value="">Sin forzar</option>
                <option value="9/16">Vertical 9:16</option>
                <option value="16/9">Horizontal 16:9</option>
              </select>
            </Field>
            <Field label="Frase debajo del video">
              <input name="video_caption" defaultValue={video.caption ?? ""} className={inputClass} />
            </Field>
          </>
        ) : null}

        {type === "audio" ? (
          <>
            <Field label="Ruta del audio">
              <input name="audio_path" required defaultValue={audio.audio.path} className={inputClass} />
            </Field>
            <Field label="Título del audio">
              <input name="audio_title" defaultValue={audio.audio.title ?? ""} className={inputClass} />
            </Field>
            <Field label="Frase">
              <input name="audio_caption" defaultValue={audio.caption ?? ""} className={inputClass} />
            </Field>
          </>
        ) : null}

        {type === "cancion" ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Canción">
                <input name="song_title" required defaultValue={song.title} className={inputClass} />
              </Field>
              <Field label="Artista">
                <input name="song_artist" required defaultValue={song.artist} className={inputClass} />
              </Field>
            </div>
            <Field label="Dedicatoria">
              <textarea
                name="song_dedication"
                defaultValue={song.dedication ?? ""}
                className={textareaClass}
                rows={3}
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Texto del enlace">
                <input
                  name="song_link_label"
                  defaultValue={song.links?.[0]?.label ?? "Escuchar"}
                  className={inputClass}
                />
              </Field>
              <Field label="URL (https://…)">
                <input
                  name="song_link_url"
                  defaultValue={song.links?.[0]?.url ?? ""}
                  className={inputClass}
                  placeholder="https://open.spotify.com/…"
                />
              </Field>
            </div>
            <Field label="Audio propio (opcional)">
              <input name="song_audio_path" defaultValue={song.audio?.path ?? ""} className={inputClass} />
            </Field>
          </>
        ) : null}

        {type === "recuerdo" ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Cuándo">
                <input name="memory_when" defaultValue={memory.when ?? ""} className={inputClass} />
              </Field>
              <Field label="Dónde">
                <input name="memory_where" defaultValue={memory.where ?? ""} className={inputClass} />
              </Field>
            </div>
            <Field label="Relato" hint="Separa párrafos con una línea en blanco.">
              <textarea
                name="memory_paragraphs"
                required
                defaultValue={(memory.paragraphs ?? []).join("\n\n")}
                className={textareaClass}
                rows={8}
              />
            </Field>
            <PhotoListFields
              prefix="memory_photo"
              photos={photos}
              setPhotos={setPhotos}
              suggestPath={lastUploadPath}
            />
          </>
        ) : null}

        {type === "cupon" || type === "regalo" || type === "experiencia" ? (
          <>
            <Field label="Regalo vinculado">
              {gifts.length > 0 ? (
                <select name="gift_id" className={inputClass} defaultValue={giftContent.giftId}>
                  {gifts.map((gift) => (
                    <option key={gift.id} value={gift.id}>
                      {gift.title} ({gift.id})
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  name="gift_id"
                  required
                  defaultValue={giftContent.giftId}
                  className={inputClass}
                  placeholder="id-del-regalo"
                />
              )}
            </Field>
            <Field label="Nota (opcional)">
              <input name="gift_note" defaultValue={giftContent.note ?? ""} className={inputClass} />
            </Field>
          </>
        ) : null}

        {canAttachGift ? (
          <div className="space-y-4 rounded-xl border border-niebla bg-marfil/40 p-4">
            <p className="text-sm font-medium text-tinta">Cupón o regalo al final (opcional)</p>
            <p className="text-xs text-tinta-suave">
              Se muestra debajo de la carta/fotos, con el ticket para reclamar.
            </p>
            <Field label="Regalo">
              <select
                name="extra_gift_id"
                className={inputClass}
                defaultValue={attachedGift?.giftId ?? ""}
              >
                <option value="">Ninguno</option>
                {gifts.map((gift) => (
                  <option key={gift.id} value={gift.id}>
                    {gift.title} ({gift.id})
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Nota (opcional)">
              <input
                name="extra_gift_note"
                defaultValue={attachedGift?.note ?? ""}
                className={inputClass}
                placeholder="Un dulce para empezar diciembre."
              />
            </Field>
          </div>
        ) : null}

        {type === "final" ? (
          <>
            <Field label="Epígrafe de apertura">
              <input name="finale_epigraph" defaultValue={finale.epigraph ?? ""} className={inputClass} />
            </Field>
            <FinaleChapters chapters={chapters} setChapters={setChapters} gifts={gifts} />
          </>
        ) : null}

        {state?.error ? (
          <p className="text-sm text-frambuesa" role="alert">
            {state.error}
          </p>
        ) : null}
        {state?.problems ? (
          <ul className="list-disc space-y-1 pl-5 text-sm text-frambuesa" role="alert">
            {state.problems.map((problem) => (
              <li key={problem}>{problem}</li>
            ))}
          </ul>
        ) : null}
        {state?.ok ? <p className="text-sm text-borgona">Guardado.</p> : null}

        <button type="submit" disabled={pending} className={buttonPrimary}>
          {pending ? "Guardando…" : "Guardar sobre"}
        </button>
      </form>
    </div>
  );
}

function LetterFields({ prefix, initial }: { prefix: string; initial: LetterContent }) {
  return (
    <div className="space-y-4 rounded-xl border border-niebla bg-papel/80 p-4">
      <p className="font-serif text-lg italic text-borgona">Carta</p>
      <Field label="Saludo">
        <input name={`${prefix}_greeting`} defaultValue={initial.greeting ?? ""} className={inputClass} placeholder="Hola," />
      </Field>
      <Field label="Cuerpo" hint="Separa párrafos con una línea en blanco.">
        <textarea
          name={`${prefix}_paragraphs`}
          required
          defaultValue={(initial.paragraphs ?? []).join("\n\n")}
          className={textareaClass}
          rows={10}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Cierre">
          <input name={`${prefix}_closing`} defaultValue={initial.closing ?? ""} className={inputClass} />
        </Field>
        <Field label="Firma">
          <input name={`${prefix}_signature`} defaultValue={initial.signature ?? ""} className={inputClass} />
        </Field>
      </div>
    </div>
  );
}

function PhotoListFields({
  prefix,
  photos,
  setPhotos,
  captionDefault,
  suggestPath,
}: {
  prefix: string;
  photos: PhotoDraft[];
  setPhotos: (photos: PhotoDraft[]) => void;
  captionDefault?: string;
  suggestPath?: string | null;
}) {
  return (
    <div className="space-y-4 rounded-xl border border-niebla bg-papel/80 p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="font-serif text-lg italic text-borgona">Fotos</p>
        <button
          type="button"
          className="text-sm text-borgona underline-offset-4 hover:underline"
          onClick={() => setPhotos([...photos, emptyPhoto()])}
        >
          + Añadir foto
        </button>
      </div>
      <input type="hidden" name={`${prefix}_count`} value={photos.length} />
      {captionDefault !== undefined ? (
        <Field label="Frase de la galería">
          <input name="photo_caption" defaultValue={captionDefault} className={inputClass} />
        </Field>
      ) : null}
      {suggestPath ? (
        <p className="text-xs text-tinta-suave">
          Última subida (copiada): <code className="text-borgona">{suggestPath}</code>
        </p>
      ) : null}
      {photos.map((photo, index) => (
        <div key={index} className="space-y-3 rounded-lg border border-niebla bg-white/80 p-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Foto {index + 1}</p>
            {photos.length > 1 ? (
              <button
                type="button"
                className="text-xs text-frambuesa"
                onClick={() => setPhotos(photos.filter((_, i) => i !== index))}
              >
                Quitar
              </button>
            ) : null}
          </div>
          <Field label="Ruta en el bucket">
            <input
              name={`${prefix}_${index}_path`}
              value={photo.path}
              onChange={(event) => {
                const next = [...photos];
                next[index] = { ...photo, path: event.target.value };
                setPhotos(next);
              }}
              className={inputClass}
              placeholder="dia-02/foto-1.jpg"
            />
          </Field>
          <Field label="Descripción (accesibilidad)">
            <input
              name={`${prefix}_${index}_alt`}
              value={photo.alt}
              onChange={(event) => {
                const next = [...photos];
                next[index] = { ...photo, alt: event.target.value };
                setPhotos(next);
              }}
              className={inputClass}
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Ancho px">
              <input
                type="number"
                name={`${prefix}_${index}_width`}
                value={photo.width}
                onChange={(event) => {
                  const next = [...photos];
                  next[index] = { ...photo, width: Number(event.target.value) || 1600 };
                  setPhotos(next);
                }}
                className={inputClass}
              />
            </Field>
            <Field label="Alto px">
              <input
                type="number"
                name={`${prefix}_${index}_height`}
                value={photo.height}
                onChange={(event) => {
                  const next = [...photos];
                  next[index] = { ...photo, height: Number(event.target.value) || 1200 };
                  setPhotos(next);
                }}
                className={inputClass}
              />
            </Field>
          </div>
          <Field label="Pie de foto">
            <input
              name={`${prefix}_${index}_caption`}
              value={photo.caption ?? ""}
              onChange={(event) => {
                const next = [...photos];
                next[index] = { ...photo, caption: event.target.value };
                setPhotos(next);
              }}
              className={inputClass}
            />
          </Field>
        </div>
      ))}
    </div>
  );
}

function FinaleChapters({
  chapters,
  setChapters,
  gifts,
}: {
  chapters: ChapterDraft[];
  setChapters: (chapters: ChapterDraft[]) => void;
  gifts: readonly Gift[];
}) {
  return (
    <div className="space-y-4 rounded-xl border border-niebla bg-papel/80 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-serif text-lg italic text-borgona">Capítulos del 29</p>
        <div className="flex gap-2 text-sm">
          <button
            type="button"
            className="text-borgona underline-offset-4 hover:underline"
            onClick={() => setChapters([...chapters, { kind: "mensaje", text: "" }])}
          >
            + Mensaje
          </button>
          <button
            type="button"
            className="text-borgona underline-offset-4 hover:underline"
            onClick={() =>
              setChapters([
                ...chapters,
                { kind: "carta", greeting: "", paragraphs: "", closing: "", signature: "" },
              ])
            }
          >
            + Carta
          </button>
          <button
            type="button"
            className="text-borgona underline-offset-4 hover:underline"
            onClick={() => setChapters([...chapters, { kind: "regalo", giftId: gifts[0]?.id ?? "" }])}
          >
            + Regalo
          </button>
        </div>
      </div>
      <input type="hidden" name="chapter_count" value={chapters.length} />
      {chapters.map((chapter, index) => (
        <div key={index} className="space-y-3 rounded-lg border border-niebla bg-white/80 p-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">
              Capítulo {index + 1} · {chapter.kind}
            </p>
            <button
              type="button"
              className="text-xs text-frambuesa"
              onClick={() => setChapters(chapters.filter((_, i) => i !== index))}
            >
              Quitar
            </button>
          </div>
          <input type="hidden" name={`chapter_${index}_kind`} value={chapter.kind} />
          {chapter.kind === "mensaje" ? (
            <Field label="Texto">
              <textarea
                name={`chapter_${index}_text`}
                value={chapter.text}
                onChange={(event) => {
                  const next = [...chapters];
                  next[index] = { kind: "mensaje", text: event.target.value };
                  setChapters(next);
                }}
                className={textareaClass}
                rows={4}
              />
            </Field>
          ) : null}
          {chapter.kind === "carta" ? (
            <>
              <Field label="Saludo">
                <input
                  name={`chapter_${index}_carta_greeting`}
                  value={chapter.greeting}
                  onChange={(event) => {
                    const next = [...chapters];
                    next[index] = { ...chapter, greeting: event.target.value };
                    setChapters(next);
                  }}
                  className={inputClass}
                />
              </Field>
              <Field label="Párrafos">
                <textarea
                  name={`chapter_${index}_carta_paragraphs`}
                  value={chapter.paragraphs}
                  onChange={(event) => {
                    const next = [...chapters];
                    next[index] = { ...chapter, paragraphs: event.target.value };
                    setChapters(next);
                  }}
                  className={textareaClass}
                  rows={6}
                />
              </Field>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Cierre">
                  <input
                    name={`chapter_${index}_carta_closing`}
                    value={chapter.closing}
                    onChange={(event) => {
                      const next = [...chapters];
                      next[index] = { ...chapter, closing: event.target.value };
                      setChapters(next);
                    }}
                    className={inputClass}
                  />
                </Field>
                <Field label="Firma">
                  <input
                    name={`chapter_${index}_carta_signature`}
                    value={chapter.signature}
                    onChange={(event) => {
                      const next = [...chapters];
                      next[index] = { ...chapter, signature: event.target.value };
                      setChapters(next);
                    }}
                    className={inputClass}
                  />
                </Field>
              </div>
            </>
          ) : null}
          {chapter.kind === "regalo" ? (
            <Field label="Regalo">
              <select
                name={`chapter_${index}_gift_id`}
                className={inputClass}
                value={chapter.giftId}
                onChange={(event) => {
                  const next = [...chapters];
                  next[index] = { kind: "regalo", giftId: event.target.value };
                  setChapters(next);
                }}
              >
                {gifts.map((gift) => (
                  <option key={gift.id} value={gift.id}>
                    {gift.title}
                  </option>
                ))}
              </select>
            </Field>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function MediaUpload({
  day,
  action,
  pending,
  error,
  path,
}: {
  day: number;
  action: (payload: FormData) => void;
  pending: boolean;
  error?: string;
  path?: string;
}) {
  return (
    <section className="rounded-2xl border border-niebla bg-white/70 p-5">
      <h2 className="font-serif text-xl italic">1. Subir archivo</h2>
      <p className="mt-2 text-sm text-tinta-suave">
        Sube la foto, video o audio. Luego pega la ruta en el formulario de abajo.
      </p>
      <form action={action} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
        <input type="hidden" name="day" value={day} />
        <Field label="Archivo">
          <input type="file" name="file" required accept="image/*,video/*,audio/*" className={inputClass} />
        </Field>
        <button type="submit" disabled={pending} className={buttonSecondary}>
          {pending ? "Subiendo…" : "Subir"}
        </button>
      </form>
      {error ? (
        <p className="mt-3 text-sm text-frambuesa" role="alert">
          {error}
        </p>
      ) : null}
      {path ? (
        <p className="mt-3 break-all rounded-lg bg-papel px-3 py-2 font-mono text-sm text-borgona">{path}</p>
      ) : null}
    </section>
  );
}
