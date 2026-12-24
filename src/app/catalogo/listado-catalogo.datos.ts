import type { Entidad } from "../../catalogo/catalogo.ts";
import { entidadesDelCapitulo, type EntidadEnLamina } from "../_componentes/lamina.datos.ts";
import { CAPITULOS, type Capitulo, type IdDeCapitulo } from "../capitulos.ts";
import { obtenerEntidades } from "../entidades.datos.ts";

/**
 * La vista-modelo del Catálogo (ADR 0029). **Datos reales**, del módulo
 * `catalogo`.
 */

export type CapituloDelListado = Capitulo & {
  descripcion: string;
  entidades: EntidadEnLamina[];
};

/** La bajada de cada capítulo en esta pantalla. El inicio tiene las suyas. */
const DESCRIPCIONES: Record<IdDeCapitulo, string> = {
  historia: "De la Revolución de Mayo al país moderno.",
  geografia: "Puna, pampa, río y estrecho.",
  arquitectura: "La ciudad contada por sus fachadas.",
  cultura: "Tango, filete y otras invenciones porteñas.",
  proceres: "Quiénes fueron, más allá del bronce.",
};

/** Las entidades agrupadas por capítulo. Uno sin entidades no aparece. */
export function aCapitulos(entidades: Entidad[]): CapituloDelListado[] {
  return CAPITULOS.map((capitulo) => ({
    ...capitulo,
    descripcion: DESCRIPCIONES[capitulo.id],
    entidades: entidadesDelCapitulo(capitulo.id, entidades),
  })).filter((capitulo) => capitulo.entidades.length > 0);
}

export async function obtenerCapitulosDelCatalogo(): Promise<CapituloDelListado[]> {
  return aCapitulos(await obtenerEntidades());
}
