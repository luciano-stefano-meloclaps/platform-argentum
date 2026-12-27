/**
 * El filtrado del catálogo: qué capítulos y qué entidades quedan a la vista
 * según el capítulo elegido y lo que se escribió en el buscador.
 *
 * Corre en el navegador, con lo que la página ya trae: por eso no es parte del
 * `*.datos.ts` (ADR 0029) y la página sigue siendo estática.
 */

/** Lo único que el filtrado mira. La pantalla pasa su propio tipo, más ancho. */
type CapituloFiltrable = {
  id: string;
  entidades: { nombre: string; resumen: string }[];
};

type Filtros<Capitulo extends CapituloFiltrable> = {
  /** El capítulo elegido, o `undefined` si se eligió «Todas». */
  id: Capitulo["id"] | undefined;
  busqueda: string;
};

/**
 * Sin tildes, sin diéresis y en minúscula: «GÜEMES», «Güemes» y «guemes» son lo
 * mismo. También iguala la «ñ» con la «n», para quien escribe en un teclado que
 * no la tiene.
 */
function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

/**
 * Los capítulos con al menos una entidad que cumple los dos filtros a la vez.
 *
 * El buscador mira el nombre y el resumen. Pide todas las palabras escritas, en
 * cualquier orden: «guemes martin» encuentra a Martín Miguel de Güemes.
 */
export function filtrarCapitulos<Capitulo extends CapituloFiltrable>(
  capitulos: Capitulo[],
  { id, busqueda }: Filtros<Capitulo>,
): Capitulo[] {
  const palabras = normalizar(busqueda).split(/\s+/).filter(Boolean);

  return capitulos
    .filter((capitulo) => id === undefined || capitulo.id === id)
    .map((capitulo) => ({
      ...capitulo,
      entidades: capitulo.entidades.filter(({ nombre, resumen }) => {
        const texto = normalizar(`${nombre} ${resumen}`);
        return palabras.every((palabra) => texto.includes(palabra));
      }),
    }))
    .filter((capitulo) => capitulo.entidades.length > 0);
}

/** Cuántas entidades suman estos capítulos. */
export function contarEntidades(capitulos: CapituloFiltrable[]): number {
  return capitulos.reduce((total, capitulo) => total + capitulo.entidades.length, 0);
}
