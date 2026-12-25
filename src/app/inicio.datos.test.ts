import { describe, expect, it, vi } from "vitest";

import type { Entidad } from "../catalogo/catalogo.ts";
import { aInicio } from "./inicio.datos.ts";

// El punto de entrada del módulo abre la conexión a la base al importarse, y
// acá se prueba solo la transformación.
vi.mock("../catalogo/catalogo.ts", () => ({ listarPorTipo: vi.fn() }));

function procer(slug: string): Entidad<"procer"> {
  return {
    id: "00000000-0000-4000-8000-000000000000",
    tipo: "procer",
    slug,
    nombre: `Prueba ${slug}`,
    rutaDeImagen: `/contenido/procer/${slug}.webp`,
    datos: {
      nombreCompleto: "Ada de la Prueba",
      anioDeNacimiento: 1800,
      anioDeMuerte: 1870,
      resumen: "Un resumen.",
      semblanza: "Una semblanza.",
      imagen: { textoAlternativo: "Un retrato.", credito: "Alguien.", licencia: "dominio-publico" },
    },
  };
}

describe("aInicio", () => {
  it("muestra siempre los cinco capítulos, en su orden", () => {
    const nombres = ["Historia", "Geografía", "Arquitectura", "Cultura", "Próceres"];

    expect(aInicio([]).capitulos.map(({ nombre }) => nombre)).toEqual(nombres);
    expect(aInicio([procer("a")]).capitulos.map(({ nombre }) => nombre)).toEqual(nombres);
  });

  it("solo el capítulo con fichas enlaza a su grupo del Catálogo", () => {
    expect(aInicio([procer("a")]).capitulos.map(({ id, enlace }) => [id, enlace])).toEqual([
      ["historia", undefined],
      ["geografia", undefined],
      ["arquitectura", undefined],
      ["cultura", undefined],
      ["proceres", "/catalogo#proceres"],
    ]);
  });

  it("el rótulo nombra solo los capítulos con fichas", () => {
    expect(aInicio([procer("a")]).rotulo).toBe("Próceres");
    expect(aInicio([]).rotulo).toBeUndefined();
  });

  it("destaca las primeras cuatro del catálogo, con su número y su capítulo", () => {
    const { destacadas } = aInicio(["a", "b", "c", "d", "e"].map(procer));

    expect(destacadas.map(({ entidad }) => [entidad.slug, entidad.numero])).toEqual([
      ["a", "001"],
      ["b", "002"],
      ["c", "003"],
      ["d", "004"],
    ]);
    expect(destacadas.every(({ capitulo }) => capitulo.id === "proceres")).toBe(true);
  });

  it("con menos de cuatro, destaca las que haya", () => {
    expect(aInicio([procer("a")]).destacadas).toHaveLength(1);
  });

  it("el encabezado abre la primera ficha del catálogo", () => {
    expect(aInicio([procer("a"), procer("b")]).unaFicha).toEqual({ nombre: "Prueba a", enlace: "/catalogo/a" });
  });

  it("sin fichas, no hay ningún enlace ni lámina que ofrecer", () => {
    const { capitulos, destacadas, unaFicha } = aInicio([]);

    expect(capitulos.every(({ enlace }) => enlace === undefined)).toBe(true);
    expect(destacadas).toEqual([]);
    expect(unaFicha).toBeUndefined();
  });
});
