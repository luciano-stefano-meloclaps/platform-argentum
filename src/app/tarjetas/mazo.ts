/**
 * El recorrido del mazo: qué tarjeta toca, si ya se respondió y el recuento. Son
 * funciones puras que corren en el navegador, y nada se guarda: al recargar se
 * empieza de cero (`docs/decisiones-pendientes.md` §2).
 */

export type EstadoDelMazo = Readonly<{
  /** Cuántas tarjetas tiene el mazo. */
  total: number;
  /** La tarjeta actual, desde 0. Con el mazo terminado vale `total`. */
  indice: number;
  aciertos: number;
  /** Las que se respondieron mal. */
  paraRepasar: number;
  /** Cómo salió la tarjeta actual, o `undefined` si todavía no se respondió. */
  resultado: "acierto" | "error" | undefined;
}>;

export type AccionDelMazo =
  /** `elegido` es lo que tocó el visitante; `esVerdadera`, lo que es la afirmación. */
  { tipo: "responder"; elegido: boolean; esVerdadera: boolean } | { tipo: "siguiente" } | { tipo: "reiniciar" };

export function estadoInicialDelMazo(total: number): EstadoDelMazo {
  return { total, indice: 0, aciertos: 0, paraRepasar: 0, resultado: undefined };
}

export function estaTerminado({ indice, total }: EstadoDelMazo): boolean {
  return indice >= total;
}

export function reducirMazo(estado: EstadoDelMazo, accion: AccionDelMazo): EstadoDelMazo {
  switch (accion.tipo) {
    case "responder": {
      // Una sola respuesta por tarjeta: tocar dos veces no cuenta dos veces.
      if (estaTerminado(estado) || estado.resultado !== undefined) return estado;

      return accion.elegido === accion.esVerdadera
        ? { ...estado, aciertos: estado.aciertos + 1, resultado: "acierto" }
        : { ...estado, paraRepasar: estado.paraRepasar + 1, resultado: "error" };
    }
    case "siguiente":
      // Ninguna tarjeta se saltea.
      if (estado.resultado === undefined) return estado;
      return { ...estado, indice: estado.indice + 1, resultado: undefined };
    case "reiniciar":
      return estadoInicialDelMazo(estado.total);
  }
}

/** Más que un doble toque, y menos que lo que se tarda en leer y elegir. */
const PAUSA_ENTRE_PASOS = 400;

/**
 * Si un toque es el segundo de un doble toque. En cada paso aparece un botón donde
 * estaba el anterior: sin esto, ese segundo toque saltearía el dorso o respondería
 * la tarjeta siguiente.
 *
 * Mide el tiempo desde el último toque que contó, en milisegundos. `detail` no
 * alcanza, porque sigue subiendo mientras alguien toca rápido y a propósito. Solo
 * se usa para saber si fue el teclado, que da 0: ahí el foco ya cambió de lugar y
 * no hay doble toque posible.
 */
export function esDobleToque(
  anterior: number | undefined,
  { detail, timeStamp }: Pick<UIEvent, "detail" | "timeStamp">,
): boolean {
  return detail > 0 && anterior !== undefined && timeStamp - anterior < PAUSA_ENTRE_PASOS;
}
