/** Más que un doble toque, y menos que lo que se tarda en leer y elegir. */
const PAUSA_ENTRE_PASOS = 400;

/**
 * Si un toque es el segundo de un doble toque. En cada paso de las tarjetas y del
 * quiz aparece un botón donde estaba el anterior: sin esto, ese segundo toque
 * saltearía la respuesta o elegiría una en la pregunta siguiente.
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
