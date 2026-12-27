import { describe, expect, it } from "vitest";

import { capituloDe } from "../capitulos.ts";
import {
  PARTIDA_SIN_EMPEZAR,
  reducirPartida,
  sortearPartida,
  type AccionDeLaPartida,
  type EstadoDeLaPartida,
} from "./partida.ts";
import type { PreguntaDelQuiz } from "./quiz.datos";

const OPCIONES = ["bien", "mal", "peor", "nada"];

function preguntas(cantidad: number): PreguntaDelQuiz[] {
  return Array.from({ length: cantidad }, (_, i) => ({
    id: `pregunta-${String(i)}`,
    enunciado: "¿Cuál es?",
    opciones: OPCIONES,
    correcta: "bien",
    datoCorrecto: "Es bien.",
    ficha: { nombre: "Ada Prueba", ruta: "/catalogo/ada-prueba" },
    capitulo: capituloDe("procer"),
  }));
}

/** Un azar de mentira: repite la serie en orden. */
function serie(...valores: number[]): () => number {
  let i = 0;
  return () => valores[i++ % valores.length] ?? 0;
}

function aplicar(estado: EstadoDeLaPartida, ...acciones: AccionDeLaPartida[]): EstadoDeLaPartida {
  return acciones.reduce(reducirPartida, estado);
}

function empezada(cantidad: number): EstadoDeLaPartida {
  return reducirPartida(PARTIDA_SIN_EMPEZAR, { tipo: "empezar", preguntas: preguntas(cantidad) });
}

const acertar: AccionDeLaPartida = { tipo: "responder", opcion: "bien" };
const errar: AccionDeLaPartida = { tipo: "responder", opcion: "mal" };
const siguiente: AccionDeLaPartida = { tipo: "siguiente" };

describe("sortearPartida", () => {
  const ids = (sorteadas: PreguntaDelQuiz[]) => sorteadas.map(({ id }) => id);

  it.each([
    { hay: 11, salen: 10 },
    { hay: 10, salen: 10 },
    { hay: 3, salen: 3 },
    { hay: 0, salen: 0 },
  ])("con $hay preguntas salen $salen, sin repetir", ({ hay, salen }) => {
    const sorteadas = sortearPartida({ preguntas: preguntas(hay), preguntasPorPartida: 10 }, serie(0.9, 0.1, 0.5));

    expect(new Set(ids(sorteadas)).size).toBe(salen);
    expect(sorteadas).toHaveLength(salen);
  });

  it("el azar decide cuáles salen y en qué orden", () => {
    const quiz = { preguntas: preguntas(4), preguntasPorPartida: 2 };

    expect(ids(sortearPartida(quiz, () => 0))).toEqual(["pregunta-0", "pregunta-1"]);
    expect(ids(sortearPartida(quiz, () => 0.99))).toEqual(["pregunta-3", "pregunta-2"]);
  });

  it("vuelve a mezclar las opciones sin perder ninguna", () => {
    const [pregunta] = sortearPartida({ preguntas: preguntas(1), preguntasPorPartida: 10 }, () => 0.99);

    expect(pregunta?.opciones).toEqual(OPCIONES.toReversed());
  });

  it("no toca las preguntas que recibe", () => {
    const quiz = { preguntas: preguntas(3), preguntasPorPartida: 2 };
    sortearPartida(quiz, () => 0.99);

    expect(quiz.preguntas).toEqual(preguntas(3));
  });
});

describe("reducirPartida", () => {
  it("empezar abre la primera pregunta, sin respuesta y sin aciertos", () => {
    expect(empezada(3)).toMatchObject({ indice: 0, aciertos: 0, elegida: undefined });
  });

  it("acertar suma, y no avanza sola: primero se lee la devolución", () => {
    expect(aplicar(empezada(3), acertar)).toMatchObject({ indice: 0, aciertos: 1, elegida: "bien" });
  });

  it("errar no suma, y recuerda lo elegido", () => {
    expect(aplicar(empezada(3), errar)).toMatchObject({ indice: 0, aciertos: 0, elegida: "mal" });
  });

  it("la primera respuesta queda", () => {
    expect(aplicar(empezada(3), errar, acertar)).toMatchObject({ aciertos: 0, elegida: "mal" });
    expect(aplicar(empezada(3), acertar, acertar)).toMatchObject({ aciertos: 1 });
  });

  it("siguiente avanza, limpia la respuesta y conserva los aciertos", () => {
    expect(aplicar(empezada(3), acertar, siguiente)).toMatchObject({ indice: 1, aciertos: 1, elegida: undefined });
  });

  it("siguiente sin haber respondido no hace nada", () => {
    const estado = empezada(3);

    expect(aplicar(estado, siguiente)).toBe(estado);
  });

  it("sin empezar no se puede responder", () => {
    expect(aplicar(PARTIDA_SIN_EMPEZAR, acertar, siguiente)).toBe(PARTIDA_SIN_EMPEZAR);
  });

  it("después de la última queda terminada, con los aciertos de esa partida", () => {
    const fin = aplicar(empezada(3), acertar, siguiente, errar, siguiente, acertar, siguiente);

    expect(fin).toMatchObject({ indice: 3, aciertos: 2 });
    expect(aplicar(fin, acertar, siguiente)).toBe(fin);
  });

  it("empezar otra vez vuelve a cero con las preguntas nuevas", () => {
    const fin = aplicar(empezada(1), acertar, siguiente);

    expect(aplicar(fin, { tipo: "empezar", preguntas: preguntas(2) })).toEqual(empezada(2));
  });
});
