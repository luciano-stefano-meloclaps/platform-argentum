import type { DatosDelQuiz, PreguntaDelQuiz } from "./quiz.datos";

/**
 * La partida: el sorteo, qué pregunta toca, qué se respondió y los aciertos. Son
 * funciones puras que corren en el navegador, y nada se guarda: al recargar se
 * empieza de cero (`docs/decisiones-pendientes.md` §2).
 */

export type EstadoDeLaPartida = Readonly<{
  /** Las sorteadas. Sin ninguna, la partida todavía no empezó. */
  preguntas: readonly PreguntaDelQuiz[];
  /** La pregunta actual, desde 0. Con la partida terminada vale el total. */
  indice: number;
  aciertos: number;
  /** La opción elegida en la pregunta actual, o `undefined` si todavía no se respondió. */
  elegida: string | undefined;
}>;

export type AccionDeLaPartida =
  /** También sirve para volver a jugar: descarta la partida anterior. */
  { tipo: "empezar"; preguntas: readonly PreguntaDelQuiz[] } | { tipo: "responder"; opcion: string } | { tipo: "siguiente" };

export const PARTIDA_SIN_EMPEZAR: EstadoDeLaPartida = { preguntas: [], indice: 0, aciertos: 0, elegida: undefined };

export function reducirPartida(estado: EstadoDeLaPartida, accion: AccionDeLaPartida): EstadoDeLaPartida {
  switch (accion.tipo) {
    case "empezar":
      return { ...PARTIDA_SIN_EMPEZAR, preguntas: accion.preguntas };
    case "responder": {
      const pregunta = estado.preguntas[estado.indice];
      // Una sola respuesta por pregunta: la primera queda.
      if (pregunta === undefined || estado.elegida !== undefined) return estado;

      return {
        ...estado,
        elegida: accion.opcion,
        aciertos: estado.aciertos + (accion.opcion === pregunta.correcta ? 1 : 0),
      };
    }
    case "siguiente":
      // Ninguna pregunta se saltea.
      if (estado.elegida === undefined) return estado;
      return { ...estado, indice: estado.indice + 1, elegida: undefined };
  }
}

/** Cuántas preguntas tiene una partida: el máximo, o las que haya si son menos. */
export function largoDeLaPartida({ preguntas, preguntasPorPartida }: DatosDelQuiz): number {
  return Math.min(preguntas.length, preguntasPorPartida);
}

/**
 * Las preguntas de una partida, sin repetir y con sus opciones vueltas a mezclar.
 * `azar` da un número entre 0 y 1, sin llegar a 1, como `Math.random`.
 */
export function sortearPartida(quiz: DatosDelQuiz, azar: () => number): PreguntaDelQuiz[] {
  return mezclar(quiz.preguntas, azar)
    .slice(0, largoDeLaPartida(quiz))
    .map((pregunta) => ({ ...pregunta, opciones: mezclar(pregunta.opciones, azar) }));
}

/** Va sacando de a uno los que quedan (Fisher-Yates): todos los órdenes son igual de probables. */
function mezclar<T>(elementos: readonly T[], azar: () => number): T[] {
  const quedan = [...elementos];
  return elementos.flatMap(() => quedan.splice(Math.floor(azar() * quedan.length), 1));
}
