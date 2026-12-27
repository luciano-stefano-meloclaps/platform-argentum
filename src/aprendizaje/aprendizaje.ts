import "server-only";

import { createHash } from "node:crypto";

import { listarPorTipo, type Entidad } from "../catalogo/catalogo.ts";

/**
 * El módulo `aprendizaje` (ADR 0002): arma el repaso a partir del catálogo.
 *
 * **Interfaz:** `obtenerMazo()`, el único **mazo** del MVP, con las **tarjetas**
 * de todas las fichas publicadas (ADR 0031).
 * «Publicadas» son todas las que devuelve `catalogo`, igual que en `/catalogo`:
 * también la de Belgrano, aunque su imagen sea provisoria (#245).
 *
 * **Invariantes:**
 *
 * - Todo sale de los campos de las fichas, que se le piden a `catalogo`. Este
 *   módulo no consulta la base ni redacta explicaciones.
 * - La generación es determinista: el mismo catálogo da el mismo mazo, en el
 *   mismo orden, que ya viene mezclado. No hay azar acá: si una pantalla quiere
 *   sortear, lo hace en el navegador (ADR 0016, Regla 5).
 * - Si a una ficha le falta un dato, falta esa tarjeta. Un catálogo vacío da `[]`.
 * - **Errores:** no agrega ninguno. Un fallo de `catalogo` se propaga (ADR 0026).
 */

/** Una afirmación de verdadero o falso sobre una ficha. */
export type Tarjeta = {
  /** Estable: depende de la ficha y del campo, no del resto del catálogo. */
  id: string;
  /** El frente. */
  afirmacion: string;
  esVerdadera: boolean;
  /** El dorso: lo que dice la ficha, sea verdadera o falsa la afirmación. */
  datoCorrecto: string;
  /** La ficha de origen. El capítulo se deriva de su `tipo` (ADR 0034). */
  ficha: Pick<Entidad, "tipo" | "slug" | "nombre">;
};

type Procer = Entidad<"procer">;

/** Cómo un campo de la ficha se vuelve tarjeta. */
type Pregunta = {
  campo: keyof Procer["datos"];
  /** La respuesta que da una ficha, o `undefined` si no puede dar esta tarjeta. */
  respuesta: (procer: Procer) => string | undefined;
  afirmacion: (procer: Procer, respuesta: string) => string;
  datoCorrecto: (respuesta: string) => string;
  /** Si la respuesta de `otro`, aun siendo distinta, no sería falsa sin dudas. */
  esDudosa?: (procer: Procer, otro: Procer) => boolean;
};

const PREGUNTAS: Pregunta[] = [
  {
    campo: "anioDeNacimiento",
    respuesta: ({ datos }) => String(datos.anioDeNacimiento),
    afirmacion: ({ nombre }, anio) => `${nombre} nació en ${anio}.`,
    datoCorrecto: (anio) => `Nació en ${anio}.`,
  },
  {
    campo: "anioDeMuerte",
    respuesta: ({ datos }) => datos.anioDeMuerte?.toString(),
    afirmacion: ({ nombre }, anio) => `${nombre} murió en ${anio}.`,
    datoCorrecto: (anio) => `Murió en ${anio}.`,
  },
  {
    // De quién habla el resumen. Si nombra a su propia entidad, no hay nada que preguntar.
    campo: "resumen",
    respuesta: ({ nombre, datos }) => (nombraA(datos.resumen, nombre) ? undefined : nombre),
    afirmacion: ({ datos }, nombre) => `Estas líneas hablan de ${nombre}: «${datos.resumen}»`,
    datoCorrecto: (nombre) => `Hablan de ${nombre}.`,
    esDudosa: ({ datos }, otro) => nombraA(datos.resumen, otro.nombre) || datos.resumen === otro.datos.resumen,
  },
];

/** El mazo, con hasta tres tarjetas por ficha. */
export async function obtenerMazo(): Promise<Tarjeta[]> {
  const proceres = (await listarPorTipo("procer")).toSorted((a, b) => comparar(a.slug, b.slug));

  // Una de cada dos se intenta falsa, corrida de ficha en ficha para que ningún
  // campo salga siempre igual.
  const tarjetas = proceres.flatMap((procer, i) =>
    PREGUNTAS.flatMap((pregunta, j) => aTarjeta(pregunta, procer, (i + j) % 2 === 1 ? otrosDesde(proceres, i) : [])),
  );

  return mezclar(tarjetas);
}

/**
 * La tarjeta de un campo, o ninguna si a la ficha le falta el dato. Es falsa si
 * alguno de `otros` presta una respuesta que no sea también verdadera.
 */
function aTarjeta(pregunta: Pregunta, procer: Procer, otros: Procer[]): Tarjeta[] {
  const correcta = pregunta.respuesta(procer);
  if (correcta === undefined) return [];

  const falsa = otros
    .filter((otro) => !pregunta.esDudosa?.(procer, otro))
    .map(pregunta.respuesta)
    .find((respuesta) => respuesta !== undefined && respuesta !== correcta);

  const { tipo, slug, nombre } = procer;

  return [
    {
      id: `${slug}:${pregunta.campo}`,
      afirmacion: pregunta.afirmacion(procer, falsa ?? correcta),
      esVerdadera: falsa === undefined,
      datoCorrecto: pregunta.datoCorrecto(correcta),
      ficha: { tipo, slug, nombre },
    },
  ];
}

/** Los demás, empezando por el siguiente, para que no preste siempre el mismo. */
function otrosDesde(proceres: Procer[], i: number): Procer[] {
  return [...proceres.slice(i + 1), ...proceres.slice(0, i)];
}

/**
 * Si un texto nombra a alguien por su apellido, que es como lo hace la prosa: el
 * resumen de Güemes dice «San Martín», no «José de San Martín».
 */
function nombraA(texto: string, nombre: string): boolean {
  const apellido = palabrasDe(nombre).at(-1);
  return apellido !== undefined && palabrasDe(texto).includes(apellido);
}

function palabrasDe(texto: string): string[] {
  return texto.match(/\p{L}+/gu) ?? [];
}

/**
 * Ordena por la huella del `id`: parece mezclado y es siempre igual. Sin esto,
 * las tarjetas de una ficha saldrían juntas y alternando verdadero y falso.
 */
function mezclar(tarjetas: Tarjeta[]): Tarjeta[] {
  const huella = ({ id }: Tarjeta) => createHash("sha256").update(id).digest("hex");
  return tarjetas.toSorted((a, b) => comparar(huella(a), huella(b)));
}

/** Sin `localeCompare`, que depende del idioma de la máquina. */
function comparar(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}
