import { obtenerMazo, type Tarjeta } from "../../aprendizaje/aprendizaje.ts";
import { capituloDe, type Capitulo } from "../capitulos.ts";

/**
 * La vista-modelo de las tarjetas (ADR 0029). **Datos reales**, del módulo
 * `aprendizaje`, que ya manda el mazo mezclado.
 */

export type TarjetaDelMazo = Omit<Tarjeta, "ficha"> & {
  ficha: { nombre: string; ruta: string };
  capitulo: Capitulo;
};

/** El mazo en el orden en que llega, con el capítulo y la dirección de cada ficha. */
export function aTarjetasDelMazo(mazo: Tarjeta[]): TarjetaDelMazo[] {
  return mazo.map(({ ficha, ...tarjeta }) => ({
    ...tarjeta,
    ficha: { nombre: ficha.nombre, ruta: `/catalogo/${ficha.slug}` },
    capitulo: capituloDe(ficha.tipo),
  }));
}

export async function obtenerTarjetasDelMazo(): Promise<TarjetaDelMazo[]> {
  return aTarjetasDelMazo(await obtenerMazo());
}
