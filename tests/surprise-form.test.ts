import { describe, expect, it } from "vitest";
import { mergePreservedExtras, parseSurpriseContent, parseSurpriseExtras } from "@/lib/admin/surprise-form";

describe("parseSurpriseContent", () => {
  it("arma una carta desde campos de formulario", () => {
    const form = new FormData();
    form.set("carta_greeting", "Hola,");
    form.set("carta_paragraphs", "Primer párrafo.\n\nSegundo párrafo.");
    form.set("carta_signature", "Sebastián");
    const { content, error } = parseSurpriseContent("carta", form);
    expect(error).toBeUndefined();
    expect(content).toEqual({
      greeting: "Hola,",
      paragraphs: ["Primer párrafo.", "Segundo párrafo."],
      signature: "Sebastián",
    });
  });

  it("exige al menos una foto", () => {
    const form = new FormData();
    form.set("photo_count", "1");
    form.set("photo_0_path", "");
    const { error } = parseSurpriseContent("foto", form);
    expect(error).toMatch(/foto/i);
  });

  it("adjunta un cupón opcional a una carta", () => {
    const form = new FormData();
    form.set("extra_gift_id", "gomitas-starburst");
    form.set("extra_gift_note", "Un dulce para empezar diciembre.");
    expect(parseSurpriseExtras("carta", form)).toEqual([
      {
        kind: "regalo",
        giftId: "gomitas-starburst",
        note: "Un dulce para empezar diciembre.",
      },
    ]);
    expect(parseSurpriseExtras("cupon", form)).toEqual([]);
  });

  it("conserva las fotos al volver a guardar el cupón", () => {
    const photos = {
      kind: "fotos" as const,
      caption: "Esta foto solo era para nosotros porque sabía que iba a terminar acá.",
      photos: [
        {
          path: "dia-07/dia-07-foto.jpg",
          alt: "Hamburguesas y papas de Festín sobre la cama, junto a la caja negra.",
          width: 960,
          height: 1280,
        },
      ],
    };
    expect(mergePreservedExtras([photos, { kind: "regalo", giftId: "combo-festin" }], [{ kind: "regalo", giftId: "combo-festin" }])).toEqual([
      photos,
      { kind: "regalo", giftId: "combo-festin" },
    ]);
  });
});
