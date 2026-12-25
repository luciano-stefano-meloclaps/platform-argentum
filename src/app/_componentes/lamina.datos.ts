import type { Entidad } from "../../catalogo/catalogo.ts";
import { CAPITULO_DE_TIPO, type IdDeCapitulo } from "../capitulos.ts";
import { imagenDe, type Imagen } from "../imagenes-pendientes.datos.ts";

/**
 * La vista-modelo de la lámina (ADR 0029), para el inicio y el Catálogo. Los
 * **datos son reales**: se los pasa cada pantalla.
 */

/** Una entidad tal como la muestra su lámina, sin la prosa de su ficha. */
export type EntidadEnLamina = {
  slug: string;
  /**
   * Su posición dentro del capítulo, desde «001» (ADR 0034). No identifica a la
   * entidad, que para eso tiene su slug, y puede cambiar cuando entra otra.
   *
   * Se calcula solo acá, y por eso todas las pantallas dicen siempre el mismo.
   */
  numero: string;
  nombre: string;
  resumen: string;
  /** Los años. `etiqueta` dice qué son a quien no los ve, si el valor no lo dice. */
  dato: { etiqueta?: string; valor: string };
  /** `undefined` si todavía no la tiene. */
  imagen: Imagen | undefined;
};

function datoDe(entidad: Entidad): EntidadEnLamina["dato"] {
  switch (entidad.tipo) {
    case "procer": {
      const { anioDeNacimiento, anioDeMuerte } = entidad.datos;
      return anioDeMuerte === undefined
        ? { valor: `Nació en ${anioDeNacimiento}` }
        : { etiqueta: "Nacimiento y muerte", valor: `${anioDeNacimiento} – ${anioDeMuerte}` };
    }
  }
}

/**
 * Las entidades de un capítulo, numeradas en el orden en que llegan. Tiene que
 * recibir todas las del catálogo: con una parte, los números saldrían distintos.
 */
export function entidadesDelCapitulo(id: IdDeCapitulo, entidades: Entidad[]): EntidadEnLamina[] {
  return entidades
    .filter((entidad) => CAPITULO_DE_TIPO[entidad.tipo] === id)
    .map((entidad, indice) => ({
      slug: entidad.slug,
      numero: String(indice + 1).padStart(3, "0"),
      nombre: entidad.nombre,
      resumen: entidad.datos.resumen,
      dato: datoDe(entidad),
      imagen: imagenDe(entidad),
    }));
}
