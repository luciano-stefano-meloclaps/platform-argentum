import { describe, expect, it, vi } from "vitest";

import type { Entidad } from "../../catalogo/catalogo.ts";
import { filtrarCapitulos } from "./filtrar-capitulos.ts";
import { aCapitulos } from "./listado-catalogo.datos.ts";

// El punto de entrada del módulo abre la conexión a la base al importarse, y
// acá se prueba solo la transformación.
vi.mock("../../catalogo/catalogo.ts", () => ({ listarPorTipo: vi.fn() }));

function procer(cambios: Partial<Entidad<"procer">["datos"]> = {}): Entidad<"procer"> {
  return {
    id: "00000000-0000-4000-8000-000000000000",
    tipo: "procer",
    slug: "ada-prueba",
    nombre: "Ada Prueba",
    rutaDeImagen: "/contenido/procer/ada-prueba.webp",
    datos: {
      nombreCompleto: "Ada de la Prueba",
      anioDeNacimiento: 1800,
      anioDeMuerte: 1870,
      resumen: "Un resumen.",
      semblanza: "Una semblanza.",
      imagen: { textoAlternativo: "Un retrato.", credito: "Alguien.", licencia: "dominio-publico" },
      ...cambios,
    },
  };
}

describe("aCapitulos", () => {
  it("sin entidades no hay ningún capítulo", () => {
    expect(aCapitulos([])).toEqual([]);
  });

  it("agrupa los próceres en el capítulo V, aunque sea el único con fichas", () => {
    const capitulos = aCapitulos([procer()]);

    expect(capitulos).toHaveLength(1);
    expect(capitulos[0]).toMatchObject({ id: "proceres", numero: "V", nombre: "Próceres" });
  });

  it("numera las entidades desde 001, en el orden en que llegan", () => {
    const capitulos = aCapitulos([procer(), { ...procer(), slug: "otra", nombre: "Otra Prueba" }]);

    expect(capitulos[0]?.entidades.map(({ slug, numero }) => [slug, numero])).toEqual([
      ["ada-prueba", "001"],
      ["otra", "002"],
    ]);
  });

  it("el número no cambia al buscar", () => {
    const capitulos = aCapitulos([procer(), { ...procer(), slug: "otra", nombre: "Otra Prueba" }]);

    expect(filtrarCapitulos(capitulos, { id: undefined, busqueda: "otra" })[0]?.entidades).toMatchObject([
      { slug: "otra", numero: "002" },
    ]);
  });

  it("deja en cada entidad solo lo que el listado muestra", () => {
    expect(aCapitulos([procer()])[0]?.entidades[0]).toEqual({
      slug: "ada-prueba",
      numero: "001",
      nombre: "Ada Prueba",
      resumen: "Un resumen.",
      dato: { etiqueta: "Nacimiento y muerte", valor: "1800 – 1870" },
      imagen: { ruta: "/contenido/procer/ada-prueba.webp", textoAlternativo: "Un retrato." },
    });
  });

  it("si no se conoce el año de muerte, dice solo cuándo nació, sin una etiqueta que lo repita", () => {
    expect(aCapitulos([procer({ anioDeMuerte: undefined })])[0]?.entidades[0]?.dato).toStrictEqual({
      valor: "Nació en 1800",
    });
  });
});
