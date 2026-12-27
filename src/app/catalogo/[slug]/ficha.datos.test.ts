import { describe, expect, it, vi } from "vitest";

import type { Entidad } from "../../../catalogo/catalogo.ts";
import { aCapitulos } from "../listado-catalogo.datos.ts";
import { aFicha } from "./ficha.datos.ts";

// El punto de entrada del módulo abre la conexión a la base al importarse, y
// acá se prueba solo la transformación.
vi.mock("../../../catalogo/catalogo.ts", () => ({ listarPorTipo: vi.fn(), obtenerPorSlug: vi.fn() }));

function procer(
  slug = "ada-prueba",
  cambios: Partial<Entidad<"procer">["datos"]> = {},
): Entidad<"procer"> {
  return {
    id: "00000000-0000-4000-8000-000000000000",
    tipo: "procer",
    slug,
    nombre: "Ada Prueba",
    rutaDeImagen: `/contenido/procer/${slug}.webp`,
    datos: {
      nombreCompleto: "Ada de la Prueba",
      anioDeNacimiento: 1800,
      anioDeMuerte: 1870,
      resumen: "Un resumen.",
      contexto: "Un contexto.",
      semblanza: "Una semblanza.",
      imagen: { textoAlternativo: "Un retrato.", credito: "Alguien.", licencia: "dominio-publico" },
      ...cambios,
    },
  };
}

/** La ficha de una entidad que está sola en el listado. */
function fichaDe(entidad: Entidad) {
  return aFicha(entidad, aCapitulos([entidad]));
}

describe("aFicha", () => {
  it("lleva todos los campos del descriptor, en el orden en que se leen", () => {
    expect(fichaDe(procer())).toMatchObject({
      nombre: "Ada Prueba",
      resumen: "Un resumen.",
      retrato: {
        ruta: "/contenido/procer/ada-prueba.webp",
        textoAlternativo: "Un retrato.",
        credito: "Alguien.",
        licencia: "Dominio público",
        entero: false,
      },
      datos: [
        { etiqueta: "Nombre completo", valor: "Ada de la Prueba" },
        { etiqueta: "Nació", valor: "1800" },
        { etiqueta: "Murió", valor: "1870" },
      ],
      lectura: [
        { titulo: "Contexto", parrafos: ["Un contexto."] },
        { titulo: "Semblanza", parrafos: ["Una semblanza."] },
      ],
    });
  });

  it("dice el capítulo y el mismo número que el listado", () => {
    const entidades = [procer("primera"), procer("segunda"), procer("tercera")];
    const capitulos = aCapitulos(entidades);

    expect(entidades.map((entidad) => aFicha(entidad, capitulos).numero)).toEqual(["001", "002", "003"]);
    expect(capitulos[0]?.entidades.map(({ numero }) => numero)).toEqual(["001", "002", "003"]);
    expect(aFicha(procer("segunda"), capitulos).capitulo).toMatchObject({ numero: "V", nombre: "Próceres" });
  });

  it("falla si la entidad no está en el listado, en vez de inventar un número", () => {
    expect(() => aFicha(procer("ausente"), aCapitulos([procer()]))).toThrow("ausente");
  });

  it("si no se conoce el año de muerte, no lo menciona", () => {
    expect(fichaDe(procer("ada-prueba", { anioDeMuerte: undefined })).datos.map(({ etiqueta }) => etiqueta)).toEqual([
      "Nombre completo",
      "Nació",
    ]);
  });

  it("sin contexto, la lectura abre con la semblanza", () => {
    expect(fichaDe(procer("ada-prueba", { contexto: undefined })).lectura.map(({ titulo }) => titulo)).toEqual([
      "Semblanza",
    ]);
  });

  it("separa los párrafos por la línea en blanco, no por un salto suelto", () => {
    const { lectura } = fichaDe(procer("ada-prueba", { semblanza: "Uno.\n\nDos,\nsigue.\n\n\nTres.\n" }));

    expect(lectura.at(-1)?.parrafos).toEqual(["Uno.", "Dos,\nsigue.", "Tres."]);
  });

  it("no deja que una raya se separe de su palabra", () => {
    const { lectura } = fichaDe(procer("ada-prueba", { semblanza: "Una —dos— tres." }));

    expect(lectura.at(-1)?.parrafos).toEqual(["Una —\u2060dos\u2060— tres."]);
  });

  it("sin la imagen definitiva no hay retrato, ni el crédito de un cuadro que no se ve", () => {
    expect(fichaDe(procer("manuel-belgrano")).retrato).toBeUndefined();
  });

  it("el retrato oval de San Martín va entero", () => {
    expect(fichaDe(procer("jose-de-san-martin")).retrato?.entero).toBe(true);
  });
});
