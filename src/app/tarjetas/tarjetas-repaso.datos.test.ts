import { describe, expect, it, vi } from "vitest";

import type { Tarjeta } from "../../aprendizaje/aprendizaje.ts";
import { aTarjetasDelMazo } from "./tarjetas-repaso.datos.ts";

// El módulo llega hasta la base al importarse, y acá se prueba solo la transformación.
vi.mock("../../aprendizaje/aprendizaje.ts", () => ({ obtenerMazo: vi.fn() }));

const TARJETA: Tarjeta = {
  id: "ada-prueba:anioDeMuerte",
  afirmacion: "Ada Prueba murió en 1850.",
  esVerdadera: false,
  datoCorrecto: "Murió en 1870.",
  ficha: { tipo: "procer", slug: "ada-prueba", nombre: "Ada Prueba" },
};

describe("aTarjetasDelMazo", () => {
  it("un mazo vacío no tiene tarjetas", () => {
    expect(aTarjetasDelMazo([])).toEqual([]);
  });

  it("le suma a cada tarjeta el capítulo y la dirección de su ficha", () => {
    expect(aTarjetasDelMazo([TARJETA])).toEqual([
      {
        id: "ada-prueba:anioDeMuerte",
        afirmacion: "Ada Prueba murió en 1850.",
        esVerdadera: false,
        datoCorrecto: "Murió en 1870.",
        ficha: { nombre: "Ada Prueba", ruta: "/catalogo/ada-prueba" },
        capitulo: expect.objectContaining({ id: "proceres", nombre: "Próceres" }) as unknown,
      },
    ]);
  });

  it("conserva el orden del módulo, que ya viene mezclado", () => {
    const mazo = ["c", "a", "b"].map((id) => ({ ...TARJETA, id }));

    expect(aTarjetasDelMazo(mazo).map(({ id }) => id)).toEqual(["c", "a", "b"]);
  });
});
