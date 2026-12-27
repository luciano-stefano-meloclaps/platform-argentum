import { describe, expect, it } from "vitest";

import { contarEntidades, filtrarCapitulos } from "./filtrar-capitulos.ts";

/** Dos capítulos: hoy el catálogo tiene fichas en uno solo, y el filtro tiene que servir para más. */
const CAPITULOS = [
  {
    id: "proceres",
    entidades: [
      { nombre: "José de San Martín", resumen: "Cruzó la cordillera y venció en Maipú." },
      { nombre: "Martín Miguel de Güemes", resumen: "Gobernador de Salta." },
    ],
  },
  {
    id: "arquitectura",
    entidades: [{ nombre: "Cabildo de Salta", resumen: "Un edificio de la época colonial, frente a la plaza." }],
  },
];

function nombres(id: string | undefined, busqueda: string): string[] {
  return filtrarCapitulos(CAPITULOS, { id, busqueda }).flatMap((capitulo) => capitulo.entidades.map(({ nombre }) => nombre));
}

describe("filtrarCapitulos", () => {
  it("sin capítulo elegido ni búsqueda, muestra todo", () => {
    expect(filtrarCapitulos(CAPITULOS, { id: undefined, busqueda: "" })).toEqual(CAPITULOS);
  });

  it("con un capítulo elegido, muestra solo las suyas", () => {
    expect(nombres("arquitectura", "")).toEqual(["Cabildo de Salta"]);
    expect(nombres("proceres", "")).toEqual(["José de San Martín", "Martín Miguel de Güemes"]);
  });

  it("da lo mismo con tildes o sin ellas, en mayúscula o en minúscula", () => {
    for (const busqueda of ["Güemes", "guemes", "GÜEMES", "GUEMES", "güemes"]) {
      expect(nombres(undefined, busqueda)).toEqual(["Martín Miguel de Güemes"]);
    }
    // Una tilde escrita como carácter aparte, como la manda macOS.
    expect(nombres(undefined, "Jose\u0301")).toEqual(["José de San Martín"]);
  });

  it("busca en el nombre y en el resumen", () => {
    expect(nombres(undefined, "cabildo")).toEqual(["Cabildo de Salta"]);
    expect(nombres(undefined, "maipu")).toEqual(["José de San Martín"]);
  });

  it("pide todas las palabras, en cualquier orden y sin contar los espacios de más", () => {
    expect(nombres(undefined, "  guemes   martin ")).toEqual(["Martín Miguel de Güemes"]);
    expect(nombres(undefined, "guemes maipu")).toEqual([]);
  });

  it("una búsqueda de solo espacios no filtra nada", () => {
    expect(contarEntidades(filtrarCapitulos(CAPITULOS, { id: undefined, busqueda: "   " }))).toBe(3);
  });

  it("combina la búsqueda con el capítulo elegido", () => {
    expect(nombres(undefined, "salta")).toEqual(["Martín Miguel de Güemes", "Cabildo de Salta"]);
    expect(nombres("proceres", "salta")).toEqual(["Martín Miguel de Güemes"]);
  });

  it("no devuelve capítulos sin resultados", () => {
    expect(filtrarCapitulos(CAPITULOS, { id: undefined, busqueda: "cabildo" }).map((capitulo) => capitulo.id)).toEqual(["arquitectura"]);
    expect(filtrarCapitulos(CAPITULOS, { id: undefined, busqueda: "no existe" })).toEqual([]);
  });

  it("no modifica los capítulos que recibe", () => {
    filtrarCapitulos(CAPITULOS, { id: "proceres", busqueda: "guemes" });
    expect(contarEntidades(CAPITULOS)).toBe(3);
  });
});

describe("contarEntidades", () => {
  it("suma las entidades de todos los capítulos", () => {
    expect(contarEntidades(CAPITULOS)).toBe(3);
    expect(contarEntidades([])).toBe(0);
  });
});
