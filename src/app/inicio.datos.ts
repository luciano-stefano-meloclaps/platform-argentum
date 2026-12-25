import type { Entidad } from "../catalogo/catalogo.ts";
import { entidadesDelCapitulo, type EntidadEnLamina } from "./_componentes/lamina.datos.ts";
import { CAPITULOS, type Capitulo, type IdDeCapitulo } from "./capitulos.ts";
import { obtenerEntidades } from "./entidades.datos.ts";

/**
 * La vista-modelo del inicio (ADR 0029). **Datos reales**, del módulo
 * `catalogo`.
 */

export type Inicio = {
  /** Los capítulos que ya tienen fichas, para no anunciar uno vacío. `undefined` si no hay ninguno. */
  rotulo: string | undefined;
  /** Los cinco, siempre. */
  capitulos: CapituloDelInicio[];
  /** Las primeras del catálogo. */
  destacadas: Destacada[];
  /** La ficha que abre el encabezado, la primera del catálogo, o `undefined` si no hay ninguna. */
  unaFicha: { nombre: string; enlace: string } | undefined;
};

export type CapituloDelInicio = Capitulo & {
  descripcion: string;
  /** La dirección de su grupo en el Catálogo, o `undefined` si todavía no tiene fichas. */
  enlace: string | undefined;
};

export type Destacada = { capitulo: Capitulo; entidad: EntidadEnLamina };

const CANTIDAD_DE_DESTACADAS = 4;

/** La bajada de cada capítulo en esta pantalla. El Catálogo tiene las suyas. */
const DESCRIPCIONES: Record<IdDeCapitulo, string> = {
  historia: "De la Revolución de Mayo a la Década Infame.",
  geografia: "De la Puna al fin del mundo.",
  arquitectura: "Palacios, cafés y el Kavanagh.",
  cultura: "Tango, letras y fileteado porteño.",
  proceres: "Quiénes fueron, más allá del billete.",
};

/** Lo que muestra el inicio, a partir de todas las entidades del catálogo. */
export function aInicio(entidades: Entidad[]): Inicio {
  const porCapitulo = CAPITULOS.map((capitulo) => ({
    capitulo,
    entidades: entidadesDelCapitulo(capitulo.id, entidades),
  }));

  const destacadas = porCapitulo
    .flatMap(({ capitulo, entidades }) => entidades.map((entidad) => ({ capitulo, entidad })))
    .slice(0, CANTIDAD_DE_DESTACADAS);

  const primera = destacadas[0];
  const conFichas = porCapitulo.filter(({ entidades }) => entidades.length > 0);

  return {
    rotulo: conFichas.map(({ capitulo }) => capitulo.nombre).join(" · ") || undefined,
    capitulos: porCapitulo.map(({ capitulo, entidades }) => ({
      ...capitulo,
      descripcion: DESCRIPCIONES[capitulo.id],
      enlace: entidades.length === 0 ? undefined : `/catalogo#${capitulo.id}`,
    })),
    destacadas,
    unaFicha: primera && { nombre: primera.entidad.nombre, enlace: `/catalogo/${primera.entidad.slug}` },
  };
}

export async function obtenerInicio(): Promise<Inicio> {
  return aInicio(await obtenerEntidades());
}
