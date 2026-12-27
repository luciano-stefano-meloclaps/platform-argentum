import type { Entidad } from "../catalogo/catalogo.ts";

/**
 * La imagen de una entidad, para cualquier pantalla (ADR 0029). **Datos reales**,
 * del módulo `catalogo`, salvo los que faltan.
 */

/**
 * Las entidades, por slug, cuyo archivo de imagen todavía es un relleno. El dato
 * no lo distingue de una imagen de verdad, y mostrarlo sería peor que no mostrar
 * nada.
 *
 * Belgrano sale de esta lista con #245, que trae su retrato. Con la lista vacía,
 * este archivo se borra y cada pantalla toma la imagen de la entidad.
 */
const SIN_IMAGEN = new Set(["manuel-belgrano"]);

export type Imagen = { ruta: string; textoAlternativo: string };

/** La imagen de una entidad, o `undefined` si todavía no la tiene. */
export function imagenDe({ slug, rutaDeImagen, datos }: Entidad): Imagen | undefined {
  if (SIN_IMAGEN.has(slug)) return undefined;

  return { ruta: rutaDeImagen, textoAlternativo: datos.imagen.textoAlternativo };
}
