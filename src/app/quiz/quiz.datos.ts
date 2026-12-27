import { obtenerQuiz, type Pregunta, type Quiz } from "../../aprendizaje/aprendizaje.ts";
import { capituloDe, type Capitulo } from "../capitulos.ts";

/**
 * La vista-modelo del quiz (ADR 0029). **Datos reales**, del módulo `aprendizaje`.
 * Lleva todas las preguntas: la partida se sortea en el navegador, en `partida.ts`.
 */

export type PreguntaDelQuiz = Omit<Pregunta, "ficha"> & {
  /** Puede ser la respuesta: no se muestra antes de responder. */
  ficha: { nombre: string; ruta: string };
  /** No delata: las cuatro opciones son del mismo tipo, y por eso del mismo capítulo. */
  capitulo: Capitulo;
};

export type DatosDelQuiz = {
  preguntas: PreguntaDelQuiz[];
  preguntasPorPartida: number;
};

/** Las preguntas en el orden en que llegan, con el capítulo y la dirección de cada ficha. */
export function aDatosDelQuiz({ preguntas, preguntasPorPartida }: Quiz): DatosDelQuiz {
  return {
    preguntas: preguntas.map(({ ficha, ...pregunta }) => ({
      ...pregunta,
      ficha: { nombre: ficha.nombre, ruta: `/catalogo/${ficha.slug}` },
      capitulo: capituloDe(ficha.tipo),
    })),
    preguntasPorPartida,
  };
}

export async function obtenerDatosDelQuiz(): Promise<DatosDelQuiz> {
  return aDatosDelQuiz(await obtenerQuiz());
}
