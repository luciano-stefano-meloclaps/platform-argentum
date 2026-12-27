import { describe, expect, it, vi } from "vitest";

import type { Pregunta } from "../../aprendizaje/aprendizaje.ts";
import { aDatosDelQuiz } from "./quiz.datos.ts";

// El módulo llega hasta la base al importarse, y acá se prueba solo la transformación.
vi.mock("../../aprendizaje/aprendizaje.ts", () => ({ obtenerQuiz: vi.fn() }));

const PREGUNTA: Pregunta = {
  id: "ada-prueba:anioDeMuerte",
  enunciado: "¿En qué año murió Ada Prueba?",
  opciones: ["1850", "1870", "1812", "1820"],
  correcta: "1870",
  datoCorrecto: "Murió en 1870.",
  ficha: { tipo: "procer", slug: "ada-prueba", nombre: "Ada Prueba" },
};

describe("aDatosDelQuiz", () => {
  it("un quiz vacío no tiene preguntas", () => {
    expect(aDatosDelQuiz({ preguntas: [], preguntasPorPartida: 10 })).toEqual({
      preguntas: [],
      preguntasPorPartida: 10,
    });
  });

  it("le suma a cada pregunta el capítulo y la dirección de su ficha", () => {
    expect(aDatosDelQuiz({ preguntas: [PREGUNTA], preguntasPorPartida: 10 }).preguntas).toEqual([
      {
        id: "ada-prueba:anioDeMuerte",
        enunciado: "¿En qué año murió Ada Prueba?",
        opciones: ["1850", "1870", "1812", "1820"],
        correcta: "1870",
        datoCorrecto: "Murió en 1870.",
        ficha: { nombre: "Ada Prueba", ruta: "/catalogo/ada-prueba" },
        capitulo: expect.objectContaining({ id: "proceres", nombre: "Próceres" }) as unknown,
      },
    ]);
  });

  it("no recorta a una partida: pasa todas las preguntas", () => {
    const preguntas = ["c", "a", "b"].map((id) => ({ ...PREGUNTA, id }));

    expect(aDatosDelQuiz({ preguntas, preguntasPorPartida: 2 }).preguntas.map(({ id }) => id)).toEqual(["c", "a", "b"]);
  });
});
