import type { Entidad } from "../catalogo/catalogo.ts";

/**
 * Los cinco capítulos del catálogo, en su orden fijo, y a cuál pertenece cada
 * tipo (ADR 0034). Es el único lugar donde está escrito.
 *
 * El número es del capítulo y no de la lista: Próceres es el V aunque sea el
 * único con fichas. El `id` es también el ancla de su grupo en el listado
 * (`/catalogo#proceres`), y el `icono`, el nombre del dibujo en `iconos.tsx`.
 *
 * El color va en clases de Tailwind, enteras, porque Tailwind lee el código como
 * texto y no encuentra una clase armada por partes. `texto` sirve también para
 * los trazos y el ícono, con `currentColor`. `marco` es la línea del chaflán. En
 * Geografía el rombo es más claro que el resto: ese tono es solo para adornos
 * (ADR 0035).
 */
export const CAPITULOS = [
  {
    id: "historia",
    numero: "I",
    nombre: "Historia",
    icono: "scroll",
    color: { texto: "text-ar-vino", rombo: "text-ar-vino", tinte: "bg-ar-vino-100", marco: "after:bg-ar-vino" },
  },
  {
    id: "geografia",
    numero: "II",
    nombre: "Geografía",
    icono: "mountains",
    color: { texto: "text-ar-celeste-700", rombo: "text-ar-celeste", tinte: "bg-ar-celeste-100", marco: "after:bg-ar-celeste-700" },
  },
  {
    id: "arquitectura",
    numero: "III",
    nombre: "Arquitectura",
    icono: "buildings",
    color: { texto: "text-ar-violeta", rombo: "text-ar-violeta", tinte: "bg-ar-violeta-100", marco: "after:bg-ar-violeta" },
  },
  {
    id: "cultura",
    numero: "IV",
    nombre: "Cultura",
    icono: "music-notes",
    color: { texto: "text-ar-laurel", rombo: "text-ar-laurel", tinte: "bg-ar-laurel-100", marco: "after:bg-ar-laurel" },
  },
  {
    id: "proceres",
    numero: "V",
    nombre: "Próceres",
    icono: "feather",
    color: { texto: "text-ar-marino", rombo: "text-ar-marino", tinte: "bg-ar-marino-100", marco: "after:bg-ar-marino" },
  },
] as const;

export type Capitulo = (typeof CAPITULOS)[number];
export type IdDeCapitulo = Capitulo["id"];

/** Un tipo nuevo no compila hasta que su capítulo esté escrito acá. */
export const CAPITULO_DE_TIPO = {
  procer: "proceres",
} satisfies Record<Entidad["tipo"], IdDeCapitulo>;

export function capituloDe(tipo: Entidad["tipo"]): Capitulo {
  const id = CAPITULO_DE_TIPO[tipo];
  const capitulo = CAPITULOS.find((uno) => uno.id === id);
  if (capitulo === undefined) throw new Error(`No existe el capítulo «${id}», el del tipo «${tipo}».`);

  return capitulo;
}
