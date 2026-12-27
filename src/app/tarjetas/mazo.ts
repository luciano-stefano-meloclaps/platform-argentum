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
