import { describe, expect, it } from "vitest";
import { parseSurpriseContent } from "@/lib/admin/surprise-form";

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
});
