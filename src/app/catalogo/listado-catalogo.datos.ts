import { listarPorTipo, type Entidad } from "../../catalogo/catalogo.ts";
import { CAPITULO_DE_TIPO, CAPITULOS, type Capitulo, type IdDeCapitulo } from "../capitulos.ts";
import { imagenDe, type Imagen } from "../imagenes-pendientes.datos.ts";

/**
 * La vista-modelo del Catálogo (ADR 0029). **Datos reales**, del módulo
 * `catalogo`.
 */

/** Una entidad tal como la muestra el listado, sin la prosa de su ficha. */
export type EntidadDelListado = {
  slug: string;
  /**
   * Su posición dentro del capítulo, desde «001» (ADR 0034). No identifica a la
   * entidad, que para eso tiene su slug, y puede cambiar cuando entra otra.
   *
   * Se calcula solo acá: la ficha lo toma de este listado, y por eso las dos
   * pantallas dicen siempre el mismo.
   */
  numero: string;
  nombre: string;
  resumen: string;
  /** Los años. `etiqueta` dice qué son a quien no los ve, si el valor no lo dice. */
  dato: { etiqueta?: string; valor: string };
  /** `undefined` si todavía no la tiene. */
  imagen: Imagen | undefined;
};

export type CapituloDelListado = Capitulo & {
  descripcion: string;
  entidades: EntidadDelListado[];
};

/** La bajada de cada capítulo en esta pantalla. La portada tiene las suyas. */
const DESCRIPCIONES: Record<IdDeCapitulo, string> = {
  historia: "De la Revolución de Mayo al país moderno.",
  geografia: "Puna, pampa, río y estrecho.",
  arquitectura: "La ciudad contada por sus fachadas.",
  cultura: "Tango, filete y otras invenciones porteñas.",
  proceres: "Quiénes fueron, más allá del bronce.",
};

function datoDe(entidad: Entidad): EntidadDelListado["dato"] {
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
 * Las entidades agrupadas por capítulo, numeradas en el orden en que llegan. Un
 * capítulo sin entidades no aparece.
 */
export function aCapitulos(entidades: Entidad[]): CapituloDelListado[] {
  return CAPITULOS.map((capitulo) => ({
    ...capitulo,
    descripcion: DESCRIPCIONES[capitulo.id],
    entidades: entidades
      .filter((entidad) => CAPITULO_DE_TIPO[entidad.tipo] === capitulo.id)
      .map((entidad, indice) => ({
        slug: entidad.slug,
        numero: String(indice + 1).padStart(3, "0"),
        nombre: entidad.nombre,
        resumen: entidad.datos.resumen,
        dato: datoDe(entidad),
        imagen: imagenDe(entidad),
      })),
  })).filter((capitulo) => capitulo.entidades.length > 0);
}

/**
 * Pide `procer` porque es el único tipo que existe. El ticket que sume el
 * segundo decide si acá se pide tipo por tipo o si el módulo devuelve todas las
 * entidades juntas (ADR 0034).
 */
export async function obtenerCapitulosDelCatalogo(): Promise<CapituloDelListado[]> {
  return aCapitulos(await listarPorTipo("procer"));
}
